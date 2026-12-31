/**
 * Walibi Holland. Coordinates in metres east, north, up from 5.76 E, 52.44 N.
 * Each entry point documents the evidence, licence and uncertainties.
 * walibi-track.json contains fitted centreline and up vectors from AHN6 and
 * OSM, retaining the surveyed 3D crossings rather than refitting the plan.
 * The measured frames use the coaster kit convention and coaster-train for
 * motion. Walibi-specific meshes cover the different manufacturer profiles.
 * Foundation depth extends below park grade to the map's lowest ground.
 * The wheel makes one turn per 105 s including a short loading stop.
 */
import { turned } from './ride-motion'
import path from './walibi-river.json'
import levels from './walibi-ground.json'
import {
  axisAngle,
  type NodeSpec,
  type ChannelSpec,
  type Quat,
  Part,
  type V3,
  type MaterialSpec,
  type GlbOptions,
  cross,
  sub,
  len,
  writeGlb,
} from './mesh'
import { PALETTE as pal, finish } from './palette'
import { train, type CarParts, type Ride, type Shuttle } from './coaster-train'
import data from './walibi-track.json'
import { writeFileSync } from 'node:fs'
import type { TrackFrame as Frame } from './coaster-kit'
type Key = keyof typeof data
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const unit = (a: V3) => mul(a, 1 / (len(a) || 1)),
  Z: V3 = [0, 0, 1],
  X: V3 = [1, 0, 0],
  Y: V3 = [0, 1, 0]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const offset = (p: V3, t: V3, x: number, l: V3, y: number, z = 0) => add(add(add(p, mul(t, x)), mul(l, y)), mul(Z, z))
const point = (f: Frame, l: number, h: number) => add(add(f.p, mul(f.left, l)), mul(f.up, h))
const mid = (a: V3, b: V3) => mul(add(a, b), 0.5)
const pi = Math.PI
function box(q: Part, c: V3, w: number, d: number, h: number, x = X, y = Y, z = Z) {
  const ring = (k: number) =>
    [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([u, v]) => add(add(add(c, mul(x, (u * w) / 2)), mul(y, (v * d) / 2)), mul(z, (h * k) / 2)))
  const a = ring(-1),
    b = ring(1)
  q.loft([a, b])
  q.cap(b, true)
  q.cap(a, false)
}
function rod(q: Part, a: V3, b: V3, r: number, n = 5, cap = false) {
  const t = unit(sub(b, a)),
    u = unit(cross(Math.abs(t[2]) > 0.94 ? X : Z, t)),
    v = cross(t, u)
  const dirs = Array.from({ length: n }, (_, i) =>
    add(mul(u, Math.cos((i * 2 * pi) / n)), mul(v, Math.sin((i * 2 * pi) / n))),
  )
  const ring = (p: V3) => dirs.map((d) => add(p, mul(d, r)))
  const A = ring(a),
    B = ring(b)
  // Cut raking legs at the footing plane before deepening foundations.
  if (a[2] === 0 && b[2] > 0.3) {
    for (const p of A) p[2] = 0
    if (cap) for (const p of B) p[2] = b[2]
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n,
      x = dirs[i],
      y = dirs[j]
    q.tri(A[i], A[j], B[j], undefined, undefined, undefined, [x, y, y])
    q.tri(A[i], B[j], B[i], undefined, undefined, undefined, [x, y, x])
  }
  if (cap) {
    q.cap(A, false)
    q.cap(B, true)
  }
}
function parts() {
  const p = new Map<MaterialSpec, Part>()
  return {
    get(m: MaterialSpec) {
      if (!p.has(m)) p.set(m, new Part())
      return p.get(m)!
    },
    list() {
      return [...p].map(([material, part]) => ({ material, part })).filter((x) => x.part.triangles)
    },
  }
}
const keys: Key[] = ['chill', 'thrill', 'goliath', 'untamed', 'lost', 'condor', 'speed', 'xpress', 'dust', 'drako']
type Spec = [
  string,
  string,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  string,
  number?,
  string?,
]
// RCDB facts: ride, manufacturer, record, height, length, speed, inversions,
// cars. Estimated pitch, track / supports / car colours. OSM station, Wikidata.
const specs: Record<Key, Spec> = {
  chill: [
    'YOY · Chill',
    'Rocky Mountain Construction',
    20669,
    29,
    655,
    80,
    0,
    8,
    1.58,
    0x2087d9,
    0x284e4b,
    0x38cfe8,
    'Single rail',
    1427932069,
    'Q133460330',
  ],
  thrill: [
    'YOY · Thrill',
    'Rocky Mountain Construction',
    20669,
    29,
    655,
    82,
    6,
    8,
    1.58,
    0x50ba52,
    0x284e4b,
    0x94d544,
    'Single rail',
    1427932069,
  ],
  goliath: [
    'Goliath',
    'Intamin',
    1565,
    46.8,
    1214,
    106,
    0,
    8,
    2.65,
    0x344c9e,
    0x313948,
    0x4288e4,
    'Mega coaster',
    724801906,
    'Q1476731',
  ],
  untamed: [
    'UNTAMED',
    'Rocky Mountain Construction',
    16047,
    36.5,
    1085,
    92,
    4,
    6,
    2.95,
    0xcb6930,
    0x987456,
    0xbe562a,
    'Hybrid IBox',
    1094632939,
    'Q60729793',
  ],
  lost: ['Lost Gravity', 'Mack Rides', 12315, 32, 680, 87, 2, 1, 3.8, 0xf5bd26, 0x34383e, 0xf3be35, 'BigDipper', 712500060],
  condor: [
    'Condor',
    'Vekoma',
    770,
    31,
    662,
    80,
    5,
    8,
    2.15,
    0xee6334,
    0x198177,
    0xbc4053,
    'Suspended looping coaster',
    279641602,
    'Q2413991',
  ],
  speed: [
    'Speed of Sound',
    'Vekoma',
    773,
    35.5,
    285,
    75.6,
    3,
    7,
    2.65,
    0xf5642f,
    0x75447e,
    0x344789,
    'Boomerang',
    279641737,
    'Q2584850',
  ],
  xpress: [
    'Xpress: Platform 13',
    'Vekoma',
    769,
    25.8,
    996,
    90,
    3,
    6,
    3.15,
    0x434956,
    0x9ca6ae,
    0xad4347,
    'LSM launch',
    undefined,
    'Q1643510',
  ],
  dust: [
    'Eat My Dust',
    'Zamperla',
    20546,
    11.8,
    200,
    40,
    0,
    7,
    1.7,
    0xb6a578,
    0x867b64,
    0xe6882e,
    'Family coaster',
    1308007027,
    'Q122459760',
  ],
  drako: ['Drako', 'Zierer', 774, 6, 199, 32, 0, 13, 1.25, 0xc3533b, 0x467c63, 0x604536, 'Tivoli', 724801749, 'Q730329'],
}
function frames(k: Key): Frame[] {
  const rows = data[k].rows,
    open = k === 'speed',
    P: V3[] = [],
    U: V3[] = []
  const get = (i: number) => rows[open ? Math.max(0, Math.min(rows.length - 1, i)) : (i + rows.length) % rows.length]
  for (let i = 0; i < rows.length; i++) {
    let a = get(i - 1),
      b = get(i),
      c = get(i + 1),
      d = get(i + 2)
    for (let j = 0; j < (open && i === rows.length - 1 ? 1 : 3); j++) {
      const h = j / 3
      const row = b.map(
        (v, n) =>
          v + 0.5 * h * (c[n] - a[n] + h * (2 * a[n] - 5 * v + 4 * c[n] - d[n] + h * (3 * v - a[n] - 3 * c[n] + d[n]))),
      )
      P.push(row.slice(0, 3) as V3)
      U.push(row.slice(3) as V3)
    }
  }
  let s = 0
  return P.map((p, i) => {
    const prev = P[i - 1] ?? (open ? p : P.at(-1)!),
      next = P[i + 1] ?? (open ? p : P[0])
    if (i) s += len(sub(p, prev))
    const t = unit(sub(next, prev)),
      left = unit(cross(U[i], t))
    return { p, t, left, up: cross(t, left), s }
  })
}
const tracks = Object.fromEntries(keys.map((k) => [k, frames(k)])) as Record<Key, Frame[]>
function closest(F: Frame[], s: number) {
  return F.reduce((a, b) => (Math.abs(a.s - s) < Math.abs(b.s - s) ? a : b))
}
const graphite = finish('graphite', 0x303844),
  cream = pal.trim,
  slate = pal.roof,
  wood = finish('oak', 0xb38963)
function sweep(q: Part, F: Frame[], l: number, h: number, w: number, d: number, sides = 4) {
  // Smooth normals along each rail prevent faceting on long transitions.
  let prev: V3[] = [],
    normals: V3[] = []
  for (const f of F) {
    const n = Array.from({ length: sides }, (_, i) => {
      const a = ((i + 0.5) * 2 * pi) / sides
      return unit(add(mul(f.left, Math.cos(a) / w), mul(f.up, Math.sin(a) / d)))
    })
    const ring = n.map((_, i) => {
      const a = ((i + 0.5) * 2 * pi) / sides
      return point(f, l + w * Math.cos(a) * 0.7071, h + d * Math.sin(a) * 0.7071)
    })
    if (prev.length)
      for (let i = 0; i < sides; i++) {
        let j = (i + 1) % sides
        q.tri(prev[i], prev[j], ring[j], undefined, undefined, undefined, [normals[i], normals[j], n[j]])
        q.tri(prev[i], ring[j], ring[i], undefined, undefined, undefined, [normals[i], n[j], n[i]])
      }
    prev = ring
    normals = n
  }
}
function car(k: Key): CarParts[] {
  const [, , , , , , , count, pitch, , , color] = specs[k],
    p = parts(),
    paint = p.get(finish('train', color)),
    seat = p.get(graphite),
    bar = p.get(cream)
  const single = k === 'chill' || k === 'thrill',
    inv = k === 'condor',
    cols = single ? 1 : k === 'lost' ? 4 : 2,
    rows = single || inv || k === 'dust' || k === 'drako' ? 1 : 2
  const width = cols * 0.72,
    base = inv ? -1.94 : 0.34
  // Leave articulation room at the inside of a tight bend. Preserve the
  // axle spacing and seat layout, shortening only the square deck ends.
  const decks: Partial<Record<Key, number>> = {
    chill: 0.87,
    thrill: 0.85,
    condor: 0.74,
    speed: 0.85,
    xpress: 0.81,
    dust: 0.74,
    drako: 0.73,
  }
  const deck = decks[k] ?? 0.89
  box(paint, [0, 0, base], pitch * deck, width, 0.4)
  box(seat, [0, 0, inv ? -0.22 : 0.14], pitch * 0.73, 0.62, 0.23)
  if (inv) box(seat, [0, 0, -0.8], 0.4, 0.4, 1.45)
  for (let row = 0; row < rows; row++)
    for (let col = 0; col < cols; col++) {
      const y = (col - (cols - 1) / 2) * 0.72,
        x = ((row - (rows - 1) / 2) * pitch) / rows
      box(seat, [x - 0.23, y, base + 0.6], 0.19, 0.57, 0.97)
      box(paint, [x - 0.24, y, base + 1.05], 0.22, 0.44, 0.28)
      box(bar, [x + 0.22, y, base + 0.53], 0.12, 0.62, 0.12)
    }
  return Array(count).fill(p.list())
}
function run(k: Key, F: Frame[]) {
  const { station: start, crest, brake, lift } = data[k]
  const route: Ride | Shuttle =
    k === 'speed'
      ? {
          start: 65,
          back: 14,
          front: 270,
          catch: 245,
          chain: 2.2,
          losses: [0.008, 0.0005],
          brakes: { from: 54, to: 80, slow: 5, stop: 4 },
          dwell: 6,
          hold: 1.5,
        }
      : {
          start,
          lift,
          crest,
          brake,
          creep: 3,
          chain: k === 'goliath' ? 5.4 : k === 'drako' ? 3.2 : 3.7,
          losses: [0.003, 0.00024],
          dwell: 5,
          drives:
            k === 'xpress'
              ? [{ from: lift, to: lift + 39, speed: 25 }]
              : k === 'lost'
                ? [{ from: 288, to: 316, speed: 9 }]
                : [],
        }
  const pitch = specs[k][8]
  return train(F, car(k), route, { pitch, base: pitch * 0.76, off: 0.045, twist: 1.6, name: specs[k][0] })
}
// Mapterhorn is coarser than the survey. Use its local ground height for
// exposed foundation caps and stair landings only. Never warp a rail.
// Below the local park datum the map has depressions, particularly
// under the lake. Extend foundations to the lowest Mapterhorn sample
// rather than bending a surveyed profile over the terrain. Both LODs
// and all rigid animation pivots share the same vertical translation.
const foundation: Record<string, number> = {
  chill: 1.8,
  thrill: 1.8,
  condor: 1.3,
  goliath: 1.15,
  untamed: 1.45,
  xpress: 2,
  river: 1.65,
  wheel: 0.7,
}

function foundationGrade(k: string, p: V3) {
  const key =
    k +
    ':' +
    p
      .slice(0, 2)
      .map((x) => x.toFixed(2))
      .join(',')
  if (process.env.WALIBI_GROUND) console.log('ground', key)
  return (levels as Record<string, number>)[key] ?? 0
}

function station(k: Key, p: ReturnType<typeof parts>, fine: boolean, steel: Part, rail: Part) {
  if (k === 'thrill') return
  if (k === 'xpress') {
    // Covered switch, station and parallel launch and brake sheds. The arch
    // roof follows the launch axis across the southern side of the lake.
    const F = tracks.xpress,
      total = F.at(-1)!.s
    for (const [a, b, w, ht] of [
      [total - 37, total, 2.4, 5.6],
      [0, 35, 2.28, 5.5],
      [53, 137, 2.27, 5.65],
    ]) {
      const keep = F.filter((f) => f.s >= a && f.s <= b)
      for (let j = 0; j < keep.length - 1; j += 5) {
        const f = keep[j],
          g = keep[Math.min(j + 5, keep.length - 1)]
        const arc = (v: Frame, t: number) =>
          offset([v.p[0], v.p[1], ht], unit(cross(Z, v.t)), Math.cos(t) * w, Z, Math.sin(t) * w * 0.67)
        const n = fine ? 9 : 4
        for (let i = 0; i < n; i++)
          p.get(slate).quad(
            arc(f, (i * pi) / n),
            arc(f, ((i + 1) * pi) / n),
            arc(g, ((i + 1) * pi) / n),
            arc(g, (i * pi) / n),
          )
        for (const side of [-1, 1]) {
          const v = side === 1 ? 0 : pi,
            A = arc(f, v),
            C = arc(g, v)
          const D: V3 = [A[0], A[1], 0.1],
            E: V3 = [C[0], C[1], 0.1]
          if (side === 1) steel.quad(D, A, C, E)
          else steel.quad(E, C, A, D)
          if (fine && j % 15 === 0) rod(rail, A, D, 0.12, 4)
        }
      }
    }
  }
  const { station } = data[k],
    roof = k === 'lost' ? 10 : k === 'xpress' ? 14 : data[k].roof,
    f = closest(tracks[k], station),
    t = unit([f.t[0], f.t[1], 0]),
    l = cross(Z, t)
  const duo = k === 'chill',
    inv = k === 'condor',
    w = duo ? 14 : k === 'drako' ? 6.2 : k === 'lost' ? 8.3 : k === 'xpress' ? 10 : 8.6
  const c = duo ? mid(f.p, closest(tracks.thrill, data.thrill.station).p) : k === 'drako' ? add(f.p, mul(l, -1.34)) : f.p
  const floor = c[2] + (inv ? -2.25 : 0.25),
    h = duo ? 8.7 : Math.max(c[2] + (inv ? 1.9 : 3.85), k === 'untamed' ? 8 : 4.7)
  const at = (x: number, y: number, z: number) => offset([c[0], c[1], z], t, x, l, y)
  const roofMat = k === 'speed' && !fine ? steel : p.get(duo || k === 'untamed' || k === 'drako' ? wood : k === 'lost' ? cream : slate)
  const walls = p.get(cream)
  for (const s of [-1, 1]) {
    const depth = k === 'drako' && s === 1 ? 0.62 : k === 'lost' ? 1.94 : 2.5
    const y = s * (w / 2 - depth / 2 - 0.05)
    box(walls, at(0, y, floor / 2), roof, depth, floor, t, l)
    for (let i = 0; i <= (fine ? 6 : 3); i++) {
      const x = (i / (fine ? 6 : 3) - 0.5) * (roof - 0.6)
      box(steel, at(x, s * (w / 2 - 0.22), h / 2), 0.34, 0.38, h, t, l)
      if (fine) rod(steel, at(x, s * (w / 2 - 0.22), h - 1.3), at(x, s * (w / 2 - 1.7), h), 0.11, 4)
    }
    box(rail, at(0, (s * w) / 2, h - 0.37), roof + 0.4, 0.27, 0.68, t, l)
    const slope = k === 'lost' || k === 'xpress' ? 0 : duo ? 0.17 : 0.235
    const side = unit(add(l, mul(Z, -s * slope)))
    box(roofMat, at(0, (s * w) / 4, h + (slope * w) / 4), roof + 1, w / 2 + 0.5, 0.35, t, side, cross(t, side))
    if (fine) {
      for (const v of [0.55, 1.08])
        rod(steel, at(-roof / 2, (s * w) / 2, floor + v), at(roof / 2, (s * w) / 2, floor + v), 0.07, 4)
      for (let i = 0; i < 8; i++)
        box(steel, at((i / 7 - 0.5) * (roof - 0.5), (s * w) / 2, floor + 0.5), 0.09, 0.09, 1.2, t, l)
      if (s === 1 && k !== 'drako') {
        const start = -roof / 2 + 1
        const rise = Math.min(floor, Math.max(0, foundationGrade(k, at(start, w / 2 + 1, 0))))
        const steps = Math.max(1, Math.round(((floor - rise) * 10) / floor))
        for (let j = 0; j < steps; j++) {
          const top = rise + ((j + 1) * (floor - rise)) / steps
          box(walls, at(start + (10 - steps + j) * 0.36, w / 2 + 1, top / 2), 0.37, 2, top, t, l)
        }
      }
    }
  }
  if (fine && k === 'drako') {
    const front = at(0, -w / 2 - 0.36, 0)
    box(roofMat, add(front, [0, 0, 5.7]), 5.6, 0.6, 3.8, t, l)
    for (const s of [-1, 1]) box(steel, at(s * 2.6, -w / 2 - 0.71, 3.6), 0.32, 0.37, 7.2, t, l)
    for (let i = 0; i < 13; i++) box(walls, at((i - 6) * 0.4, -w / 2 - 0.7, 6.65), 0.23, 0.14, 1.34, t, l)
    letters(rail, 'DRAKO', at(0, -w / 2 - 0.81, 4.5), t, 1.1)
  }
  if (fine && k === 'goliath') {
    for (let i = 0; i < 6; i++)
      for (let s of [-1, 1]) {
        const x = (i / 5 - 0.5) * (roof - 0.6)
        for (let j of [-1, 1]) rod(walls, at(x, s * (w / 2 - 0.1), h - 2), at(x + j * 1.6, s * (w / 2 - 0.1), h), 0.15, 5)
      }
  }
  if (duo || k === 'drako' || k === 'xpress') {
    box(roofMat, at(0, -w / 2, (floor + h) / 2), roof, 0.22, h - floor, t, l)
    if (fine)
      for (let i = 0; i < 12; i++) {
        const x = (i / 12 - 0.46) * roof
        box(walls, at(x, -w / 2 - 0.13, h - 1.3 + Math.sin(i * 0.65) * 0.54), roof / 12, 0.05, 0.53, t, l)
      }
  }
}
// UNTAMED: close-set straight posts carry the deck. Outer raking legs widen
// the lift tower. The horizontal tiers continue across changes of grade.
// Use Hurler's detail spacing and its simplified one-diagonal panels.
function timber(F: Frame[], fine: boolean, frame: Part, rail: Part, clear: (a: V3, b: V3) => boolean) {
  type Tower = { s: number; tops: V3[]; legs: V3[] }
  const towers: Tower[] = []
  const tier = fine ? 3.6 : 9
  const post = fine ? 0.186 : 0.28
  const bar = fine ? 0.137 : 0.22
  const member = (a: V3, b: V3, r = bar) => {
    if (len(sub(a, b)) < 0.1 || !clear(a, b)) return
    rod(frame, a, b, r, 3)
  }
  const level = (b: Tower, i: number, z: number): V3 => {
    const t = b.tops[i],
      f = b.legs[i]
    return add(f, mul(sub(t, f), z / t[2]))
  }
  const r = data.untamed
  let target = 1,
    tallFrames = 0,
    legs = 0
  for (const f of F) {
    if (f.s < target) continue
    const lift = f.s > r.lift - 1 && f.s < r.crest + 47
    const high = lift || f.p[2] > 13
    target += high ? (fine ? 2.9 : 5.8) : fine ? 4.2 : 12
    if (Math.abs(f.s - r.station) < r.roof * 0.5 || f.p[2] < 1) continue
    const axis = unit(cross(Z, f.t))
    // At rolls, move the head to the outside of the rail and widen the
    // opening to let the train pass between the two inner posts.
    const seat = point(f, 0, -0.52)
    const center = add(seat, [
      0,
      0,
      -Math.min(0.95, Math.max(0, seat[2] - 0.42), Math.abs(f.left[2]) * 1.34) * (f.up[2] > 0.32 ? 1 : 0),
    ])
    if (!clear(seat, center)) continue
    const wide = f.up[2] < 0.48
    const b: Tower = { s: f.s, tops: [], legs: [] }
    for (const direction of [-1, 1]) {
      const lateral = mul(axis, direction)
      const w = wide ? 2.85 : 1.52
      for (const gap of [0, 0.9, 1.9, 3.3, 4.7]) {
        const top = add(center, mul(lateral, w + gap))
        const foot: V3 = [top[0], top[1], 0]
        if (!clear(foot, top) || !clear(center, top)) continue
        rod(frame, center, top, post, 3)
        rod(frame, foot, top, post, 3)
        b.tops.push(top)
        b.legs.push(foot)
        legs++
        break
      }
    }
    if (!b.tops.length) continue
    if (fine) {
      member(seat, center, post)
      rod(rail, point(f, -0.68, -0.44), point(f, 0.68, -0.44), 0.155, 4)
    }
    if (high) tallFrames++
    const h = center[2]
    const prev = towers.at(-1)
    if (b.tops.length === 2) {
      if (h > 6 && (fine || lift)) {
        for (let i = 0; i < 2; i++) {
          const base = add(b.legs[i], mul(axis, (i ? 1 : -1) * Math.min(7, h * 0.225)))
          const join = level(b, i, h * 0.82)
          if (!clear(base, join)) continue
          rod(frame, base, join, post, 3)
          if (fine && h > 12) {
            const corner = add(base, mul(sub(join, base), 0.5))
            const foot: V3 = [corner[0], corner[1], 0]
            member(corner, foot, post)
            member(corner, level(b, i, corner[2]))
            member(foot, level(b, i, corner[2]))
          }
        }
      }
      if (fine)
        for (let j = 1; j * tier < h - 0.45; j++) {
          const side = (j + towers.length) % 2
          member(level(b, 0, j * tier), level(b, 1, j * tier))
          member(level(b, side, j * tier), level(b, 1 - side, (j - 1) * tier))
        }
      if (
        prev &&
        prev.tops.length === 2 &&
        f.s - prev.s < (fine ? 6 : 14) &&
        dot(sub(prev.tops[1], prev.tops[0]), axis) > 0
      ) {
        const top = Math.min(h, prev.tops[0][2])
        for (let i = 0; i < 2; i++) {
          if (fine) member(b.tops[i], prev.tops[i])
          for (let j = 1; j * tier < top + 0.8; j++) {
            const z = Math.min(j * tier, top)
            const [a, c] = (j + i + towers.length) % 2 ? [prev, b] : [b, prev]
            member(level(a, i, z), level(c, i, z))
            member(level(a, i, z), level(c, i, (j - 1) * tier))
          }
        }
      }
    }
    // On banked turns a single side can carry a cantilevered head.
    // Continue the longitudinal lattice on that side and brace it outward.
    if (b.tops.length === 1 && h > 3) {
      const ext = unit(sub(b.tops[0], center))
      const outside = add(b.legs[0], mul(ext, Math.min(4, 0.3 * h)))
      member(outside, level(b, 0, h * 0.84), post)
      if (fine) member(outside, level(b, 0, h * 0.36))
    }
    if (fine && prev && (prev.tops.length === 1 || b.tops.length === 1) && f.s - prev.s < 6) {
      for (let i = 0; i < b.tops.length; i++) {
        const j = prev.legs.length === 1 || len(sub(prev.legs[0], b.legs[i])) < len(sub(prev.legs[1], b.legs[i])) ? 0 : 1
        if (len(sub(prev.legs[j], b.legs[i])) > 5.5) continue
        member(prev.tops[j], b.tops[i])
        const limit = Math.min(h, prev.tops[j][2])
        for (let z = tier; z < limit + 0.6; z += tier) {
          const q = Math.min(z, limit)
          member(level(b, i, q), level(prev, j, q))
          member(level(b, i, q), level(prev, j, z - tier))
        }
      }
    }
    towers.push(b)
  }

  if (fine && (tallFrames < 70 || towers.length < 265 || legs < 440)) throw Error('UNTAMED lost timber supports')
  console.log('UNTAMED', fine ? 'detail' : 'low', towers.length, 'frames,', tallFrames, 'tall,', legs, 'posts')
}

// Flying Cobras, Landmarks 6090cd7 (CC0). The common Boomerang design
// has one set of interlocked masts under both spikes. Transform the survey
// by the same rotation and origin as survey/trace.py, then attach saddles
// to the actual refined Dutch rail. Foundation locations remain estimates.
function shuttleFrame(F: Frame[], fine: boolean, steel: Part, column: (a: V3, b: V3, r: number) => void) {
  const toPark = (x: number, y: number, z = 195): V3 => [
    577.42 + 0.88204384 * (x - 59.87) + 0.47116735 * (y + 63.42),
    27.46 - 0.47116735 * (x - 59.87) + 0.88204384 * (y + 63.42),
    z - 195,
  ]
  const feet = [
    [98, -7.2, -10.4, -9.4, -13.4],
    [115, 8.5, -20.7, 8.9, -28.5],
    [121, 6, -31.5, 1.2, -28.8],
    [126, 3.5, -36, -1.4, -33.3],
    [132, -4.8, -43.5, 2.4, -40],
    [149, -21.4, -35.3, -19.9, -31.7],
    [192, 16.9, -53, 19.6, -50.2],
    [207, 2.2, -37.5, -0.5, -40.2],
  ]
  for (const [s, x, y, u, v] of feet) {
    const f = closest(F, s),
      spine = point(f, 0, -0.55)
    const a = toPark(x, y),
      b = toPark(u, v)
    const direction = unit(sub(mid(a, b), [spine[0], spine[1], 0]))
    const saddle = add(spine, mul(unit(add(mul(direction, Math.abs(f.up[2]) < 0.45 ? 0.77 : 0.12), [0, 0, -1])), 1.45))
    column(a, saddle, 0.32)
    column(b, saddle, 0.32)
    rod(steel, spine, saddle, 0.37, 6)
  }
  for (const s of [48, 53, 78, 84, 90.5, 156.5, 165, 171, 178, 184, 215.5, 222, 228, 233, 237]) {
    const head = point(closest(F, s), 0, -0.55)
    column([head[0], head[1], 0], head, 0.31)
  }
  const members = [
    [
      [48.8, -54.6],
      [48.4, -54.7, 215.3],
    ],
    [
      [46.2, -59.6],
      [46.2, -59.75, 215.6],
    ],
    [
      [49.2, -54.8],
      [57.68, -61.57, 226.4],
    ],
    [
      [46.4, -59.75],
      [56.3, -63.95, 226.8],
    ],
    [
      [49.3, -55.1],
      [38.6, -47.15, 203],
    ],
    [
      [46.4, -59.6],
      [35.6, -55.05, 203],
    ],
  ].map((pair) => pair.map(([x, y, z]) => toPark(x, y, z)))
  const on = (i: number, z: number) => add(members[i][0], mul(sub(members[i][1], members[i][0]), z / members[i][1][2]))
  for (const [a, b] of members) {
    column(a, b, 0.36)
    const near = F.reduce((n, f) => (len(sub(b, f.p)) < len(sub(b, n.p)) ? f : n))
    rod(steel, b, point(near, 0, -0.4), 0.35, 5)
  }
  const levels = [
    [0.6, 7.5, 13.5, 19.7],
    [0.6, 6.5, 12, 17.3, 22, 26.7, 31],
    [0.8, 4.2, 7.9],
  ]
  for (let i = 0; i < 6; i += 2) {
    let bottom = 0
    for (const z of levels[i / 2]) {
      rod(steel, on(i, z), on(i + 1, z), 0.18, 4)
      if (bottom) {
        rod(steel, on(i, bottom), on(i + 1, z), 0.112, 3)
        if (fine) rod(steel, on(i + 1, bottom), on(i, z), 0.112, 3)
      }
      bottom = z
    }
  }
  for (const i of [0, 1])
    for (let n = 1; n < 4; n++) {
      rod(steel, on(i, levels[0][n]), on(i + 2, levels[1][n]), 0.17, 4)
      if (fine) rod(steel, on(i, levels[0][n - 1]), on(i + 2, levels[1][n]), 0.112, 3)
    }
}

// Use vertical fall, not distance along the curved rails, for the change
// from the four-chord lift truss to the triangular lower track.
const liftBox = (() => {
  const F = tracks.goliath
  const start = closest(F, data.goliath.lift)
  const crest = F.reduce((a, b) => (a.p[2] > b.p[2] ? a : b))
  const bottom = F.find((f) => f.s > crest.s + 10 && f.t[2] >= 0)!
  const fall = crest.p[2] - bottom.p[2]
  const end = F.find((f) => f.s > crest.s && f.p[2] <= crest.p[2] - (2 * fall) / 3)!
  if (fall < 44 || (crest.p[2] - end.p[2]) / fall > 0.68) throw Error('Goliath drop transition misplaced')
  return { start, crest, end, bottom }
})()
const boxed = (f: Frame) => f.s >= liftBox.start.s && f.s <= liftBox.end.s

const profiles: Record<Key, string> = {
  condor: 'Vekoma SLC · overhead tube and inverted U-shaped ties',
  xpress: 'Vekoma LSM · tubular spine and raised rail seats',
  speed: 'Vekoma Boomerang · tubular spine, U-shaped ties and spike stringers',
  lost: 'Mack BigDipper · triangular lattice with alternating black and yellow sections',
  goliath: 'Intamin Mega · box truss from lift start to two-thirds down the first drop, triangular truss elsewhere',
  untamed: 'RMC IBox · paired rectangular rails on timber bents',
  chill: 'RMC Raptor · single box rail with running flanges',
  thrill: 'RMC Raptor · single box rail with running flanges',
  drako: 'Zierer Tivoli · narrow twin rails with ladder ties',
  dust: 'Zamperla · twin rails with plate webs and a central beam',
}
// December 2026 repaint in progress. The two spikes are still orange.
// Distances along the Boomerang are estimates. Low folds the two pinks
// together and uses green for turquoise to stay within six materials.
function speedPaint(p: ReturnType<typeof parts>, fine: boolean, orange: Part) {
  const pink = p.get(finish('track-pink', 0xe94293)),
    green = p.get(finish('track-green', 0x85cd39)),
    yellow = p.get(finish('track-yellow', 0xf6c943)),
    blush = fine ? p.get(finish('track-blush', 0xf2a4bb)) : pink,
    aqua = fine ? p.get(finish('track-aqua', 0x24c4ba)) : green
  const bands: [number, Part][] = [
    [77, orange], [89, pink], [97, aqua], [112, green], [120, aqua],
    [129, pink], [136, orange], [149, blush], [158, pink], [169, yellow],
    [177, green], [183, aqua], [189, pink], [195, orange], [202, yellow],
    [207, green], [214, pink], [222, orange], [230, aqua],
  ]
  return (s: number) => bands.find(([end]) => s < end)?.[1] ?? orange
}

function paintRuns(sampled: Frame[], paint: (s: number) => Part, draw: (q: Part, frames: Frame[]) => void) {
  let start = 0
  for (let i = 1; i < sampled.length; i++) {
    if (i < sampled.length - 1 && paint(sampled[i].s) === paint(sampled[start].s)) continue
    draw(paint(sampled[start].s), sampled.slice(start, i + 1))
    start = i
  }
}

// Work in the banked track plane so both side webs follow inversions.
// The outside cheeks of a classic Vekoma tie leave the wheel path open.
function section(k: Key, F: Frame[], sampled: Frame[], rail: Part, paint: (s: number) => Part) {
  const ibox = k === 'untamed',
    inv = k === 'condor',
    mack = k === 'lost',
    mega = k === 'goliath'
  const gauge = k === 'drako' ? 0.46 : ibox ? 0.55 : mega ? 0.69 : 0.63
  if (k === 'chill' || k === 'thrill') {
    sweep(rail, sampled, 0, -0.39, 0.67, 0.63)
    sweep(rail, sampled, 0, -0.08, 0.88, 0.16)
    sweep(rail, sampled, 0, -0.66, 0.77, 0.1)
    return
  }
  const vekoma = inv || k === 'xpress' || k === 'speed',
    sign = inv ? 1 : -1
  paintRuns(sampled, paint, (q, frames) => {
    for (const side of [-1, 1]) {
      if (ibox) sweep(q, frames, side * gauge, -0.218, 0.33, 0.46)
      else sweep(q, frames, side * gauge, 0.072 * sign, 0.16, 0.16, mega ? 4 : k === 'xpress' ? 5 : 6)
    }
    if (mack) sweep(q, frames, 0, -1.07, 0.205, 0.205, 5)
    if (vekoma) sweep(q, frames, 0, sign * 0.59, 0.405, 0.405, k === 'xpress' ? 5 : 6)
    if (k === 'dust') sweep(q, frames, 0, -0.59, 0.43, 0.22)
  })
  if (k === 'speed') {
    for (const side of [-1, 1])
      for (const arm of [sampled.filter((f) => f.s < 48), sampled.filter((f) => f.s > 236)])
        sweep(rail, arm, side * 0.68, -0.5, 0.18, 0.18)
  }
  if (mega) {
    const i = sampled.indexOf(liftBox.start),
      j = sampled.indexOf(liftBox.end)
    if (i < 0 || j <= i) throw Error('Missing box transition')
    for (const run of [sampled.slice(0, i + 1), sampled.slice(j)]) sweep(rail, run, 0, -1.03, 0.22, 0.22)
    for (const side of [-1, 1]) sweep(rail, sampled.slice(i, j + 1), side * 0.56, -1.03, 0.19, 0.19)
  }
  if (ibox) return
  let prev: Frame | undefined,
    index = 0
  const pitch = mega ? 2.36 : mack ? 1.52 : k === 'xpress' ? 1.65 : inv ? 1.25 : k === 'drako' ? 0.96 : 1.26
  for (const f of F) {
    const boxRail = mega && boxed(f)
    const boundary = mega && (f === liftBox.start || f === liftBox.end)
    if (!boundary && prev && f.s - prev.s < (boxRail ? 1.52 : pitch)) continue
    const q = paint(f.s)
    if (vekoma) {
      const a = point(f, -0.76, sign * 0.49),
        b = point(f, 0.76, sign * 0.49)
      rod(q, a, b, 0.12, 4)
      for (const side of [-1, 1]) rod(q, point(f, side * 0.76, sign * 0.49), point(f, side * gauge, sign * 0.055), 0.115, 4)
    } else if (mega || mack) {
      rod(q, point(f, -gauge, -0.1), point(f, gauge, -0.1), 0.093, 3)
      if (boxRail) rod(q, point(f, -0.56, -1.03), point(f, 0.56, -1.03), 0.105, 3)
      if (boundary) for (const side of [-1, 1]) rod(q, point(f, side * gauge, -0.08), point(f, side * 0.56, -1.03), 0.11, 4)
      if (prev)
        for (const side of [-1, 1]) {
          const a = index % 2 ? prev : f,
            b = index % 2 ? f : prev
          rod(q, point(a, side * gauge, -0.08), point(b, mega && boxed(b) ? side * 0.56 : 0, mega ? -1.03 : -1.07), 0.106, 3)
        }
    } else if (k === 'dust') {
      for (const side of [-1, 1]) rod(q, point(f, side * gauge, -0.07), point(f, 0, -0.59), 0.15, 4)
    } else {
      rod(q, point(f, -gauge, -0.15), point(f, gauge, -0.15), 0.105, 4)
    }
    prev = f
    index++
  }
}

function coaster(k: Key, fine: boolean) {
  const F = tracks[k],
    p = parts(),
    spec = specs[k],
    r = data[k],
    open = k === 'speed',
    hybrid = k === 'untamed',
    inv = k === 'condor',
    single = k === 'chill' || k === 'thrill'
  const steel = p.get(finish('structure', spec[10])),
    rail = p.get(finish('track', spec[9])),
    dark = p.get(graphite)
  const paint = open ? speedPaint(p, fine, rail) :
    (s: number) => k === 'lost' && Math.floor(s / 13.5) % 2 ? dark : rail
  const short = F.at(-1)!.s < 400,
    scale = short ? 0.78 : 1
  const sampled = [F[0]]
  for (let f of F.slice(1)) {
    const b = sampled.at(-1)!
    if (
      (open && paint(f.s) !== paint(b.s)) ||
      (fine && k === 'goliath' && (f === liftBox.start || f === liftBox.end)) ||
      f.s - b.s > (fine ? 3.5 : 7) * scale ||
      dot(f.t, b.t) < (fine ? 0.996 : 0.98) ||
      dot(f.up, b.up) < (fine ? 0.986 : 0.952)
    )
      sampled.push(f)
  }
  if (!open) sampled.push(F[0])
  else if (sampled.at(-1) !== F.at(-1)) sampled.push(F.at(-1)!)
  const sign = inv ? 1 : -1
  if (fine) section(k, F, sampled, rail, paint)
  else if (open) paintRuns(sampled, paint, (q, frames) => sweep(q, frames, 0, -0.24, 1.55, 0.51))
  else sweep(rail, sampled, 0, (single ? 0.34 : 0.24) * sign, single ? 0.88 : 1.55, single ? 0.72 : 0.51)
  // Each bent is placed against the local spine. Check alternate feet before
  // drawing it to keep supports out of riders' clearance on lower passes.
  const other = single ? tracks[k === 'chill' ? 'thrill' : 'chill'] : []
  // Reject a proposed member if its tube overlaps the moving car's
  // oriented envelope. Test both lines of the duelling coaster together.
  // This is the fast placement pass. clearance.mjs checks the exported
  // car animations against the actual triangulated supports separately.
  const traffic = [...F, ...other]
  const halfWidth = k === 'lost' ? 1.44 : single ? 0.36 : 0.72
  const halfLength = spec[8] * 0.445
  function clear(a: V3, b: V3, radius = hybrid ? 0.2 : 0.36) {
    if (a[2] === 0 && foundation[k]) a = add(a, mul(Z, -foundation[k]))
    // Condor's covered siding is a separate OSM roof. Keep even the
    // sloping portal legs outside the 27.7 by 3.8 m roof rectangle.
    if (inv) {
      const axis = unit([22.51, 16.13, 0]),
        normal = cross(Z, axis)
      const rel = sub(a, [146.43, 13.2, 0]),
        travel = sub(b, a)
      let enter = 0,
        exit = 1
      for (const [u, extent] of [
        [axis, 14.05],
        [normal, 2.1],
        [Z, 6.6],
      ] as [V3, number][]) {
        const x = dot(rel, u),
          step = dot(travel, u),
          w = extent + radius
        if (Math.abs(step) < 1e-8) {
          if (Math.abs(x) > w) enter = 2
          continue
        }
        const t = (-w - x) / step,
          v = (w - x) / step
        enter = Math.max(enter, Math.min(t, v))
        exit = Math.min(exit, Math.max(t, v))
      }
      if (enter <= exit) return false
    }
    const v = sub(b, a)
    const limit = radius + 0.11
    const bounds = [halfLength + limit, halfWidth + limit, (inv ? 1.03 : 0.75) + limit]
    const xmin = Math.min(a[0], b[0]) - 5,
      xmax = Math.max(a[0], b[0]) + 5
    const ymin = Math.min(a[1], b[1]) - 5,
      ymax = Math.max(a[1], b[1]) + 5
    const zmax = Math.max(a[2], b[2]) + 5
    for (const f of traffic) {
      if (f.p[0] < xmin || f.p[0] > xmax || f.p[1] < ymin || f.p[1] > ymax || f.p[2] > zmax) continue
      const rel = sub(a, point(f, 0, inv ? -1.12 : 0.78))
      let lo = 0,
        hi = 1
      for (let j = 0; j < 3; j++) {
        const axis = j === 0 ? f.t : j === 1 ? f.left : f.up
        const base = dot(rel, axis),
          speed = dot(v, axis)
        if (Math.abs(speed) < 1e-8) {
          if (Math.abs(base) > bounds[j]) {
            lo = 2
            break
          }
        } else {
          const x = (-bounds[j] - base) / speed,
            y = (bounds[j] - base) / speed
          lo = Math.max(lo, Math.min(x, y))
          hi = Math.min(hi, Math.max(x, y))
          if (lo > hi) break
        }
      }
      if (lo <= hi) return false
    }
    return true
  }
  const pier = p.get(open ? cream : pal.stone)
  const column = (a: V3, b: V3, thick: number) => {
    rod(steel, a, b, thick, fine ? 6 : 4, fine && inv)
    if (!fine) return
    const capHeight = Math.max(0.4, foundationGrade(k, a) + 0.16)
    const foot = add(a, mul(Z, -(foundation[k] ?? 0)))
    const along = unit(sub(b, foot))
    if (capHeight < b[2] - 0.1) {
      const top = add(foot, mul(along, (capHeight - foot[2]) / along[2]))
      if (clear(a, top, thick * 1.72)) rod(pier, a, top, thick * 1.72, 6, true)
    }
    if (b[2] > 10) {
      for (let j = 7; j < len(sub(b, foot)) - 1; j += 8)
        rod(steel, add(foot, mul(along, j)), add(foot, mul(along, j + 0.18)), thick * 1.19, 6)
    }
  }
  // The Goliath tower has upright columns beneath the spine, raking
  // transverse legs with knees, and two levels of longitudinal bracing.
  // Estimate the bays in plan from the lift and return-track photographs.
  if (k === 'goliath') {
    const { crest, bottom } = liftBox
    const across = unit(cross(Z, crest.t)),
      along = cross(across, Z)
    let lastPost: V3 | undefined
    const link = (a: V3, b: V3, r: number) => {
      if (clear(a, b, r)) rod(steel, a, b, r, fine ? 5 : 3)
    }
    const atHeight = (p: V3, h: number): V3 => [p[0], p[1], h]
    for (const d of [-74, -61, -47, -33, -19, -4.5, 8, 15, 20, 26, 35, 45]) {
      const f = F.find((f) => f.s > r.lift && f.s < bottom.s && dot(sub(f.p, crest.p), along) >= d)!
      const tip = point(f, 0, -1.03)
      const h = tip[2],
        radius = h > 22 ? 0.405 : 0.31
      const base = atHeight(tip, 0)
      if (!clear(base, tip, radius)) throw Error('Blocked Goliath tower post at ' + d)
      if (!fine) rod(steel, tip, point(f, 0, -0.45), radius, 4)
      column(base, tip, radius)
      if (fine && boxed(f)) rod(steel, point(f, -0.57, -1.03), point(f, 0.57, -1.03), 0.19, 5)
      if (lastPost) {
        for (const z of [10.5, 31.5]) {
          if (Math.min(lastPost[2], h) > z + 1) link(atHeight(lastPost, z), atHeight(tip, z), z > 30 ? 0.235 : 0.185)
        }
      }
      lastPost = tip
      if (h < 9) continue
      const apex = atHeight(tip, h * (h > 40 ? 0.91 : 0.86))
      for (const sign of [-1, 1]) {
        const foot = add(base, mul(across, sign * h * 0.31))
        if (!clear(foot, apex, 0.32)) continue
        column(foot, apex, h > 25 ? 0.32 : 0.235)
        if (fine && h > 17) {
          const knee = add(foot, mul(sub(apex, foot), 0.58))
          link(knee, atHeight(tip, knee[2]), 0.18)
          link(knee, atHeight(tip, Math.min(10.5, h * 0.25)), 0.18)
        }
      }
    }
  }
  if (hybrid) timber(F, fine, steel, rail, clear)
  if (open) shuttleFrame(F, fine, steel, column)
  let last = -20,
    index = 0
  let previous: V3[] = []
  const tivoli = k === 'drako'
  for (const f of hybrid || open ? [] : F) {
    if (k === 'goliath' && f.s < liftBox.bottom.s + 4) continue
    const tall = f.p[2] > 12,
      lift = f.s >= r.lift && f.s < r.crest
    const spacing = tivoli
      ? fine
        ? 3.9
        : 6.5
      : short
        ? fine
          ? 5.6
          : 9
        : single
          ? 8.3
          : inv
            ? lift
              ? 14
              : 8.7
            : tall
              ? 12
              : 9.5
    if (f.s - last < spacing || Math.abs(f.s - r.station) < r.roof * 0.5 || Math.abs(f.t[2]) > 0.86) continue
    const head = point(
      f,
      0,
      (single ? 0.68 : fine ? (inv ? 0.72 : k === 'lost' || k === 'goliath' ? 1.07 : tivoli ? 0.36 : 0.68) : 0.59) * sign,
    )
    if (head[2] < 0.53) continue
    const transverse = unit(cross(Z, f.t)),
      along = cross(transverse, Z)
    const at = (d: number, x = 0, z = 0): V3 => offset([head[0], head[1], z], transverse, d, along, x)
    const inverted = f.up[2] < 0.16
    const portal = inv || inverted || (single && f.up[2] < 0.65)
    const wide = portal ? (inv ? 2.7 : 2.5) : 0
    const pair = portal || tall
    const tops: V3[] = []
    for (const side of pair ? [-1, 1] : [0]) {
      const top = at(wide * side, 0, head[2])
      if (wide && !clear(head, top)) continue
      const leg = inv
        ? lift
          ? 0
          : Math.min(2.4, head[2] * 0.12)
        : single && lift
          ? 1.48
          : inverted
            ? 1.1
            : Math.max(2.45, head[2] * (k === 'goliath' ? 0.18 : 0.215))
      const spread = side * (wide + leg)
      // Use the slim Tivoli post diameter in the placement test. The big
      // coaster allowance extended above Drako's shallow ladder rail.
      const thick = tivoli ? 0.139 : short ? 0.245 : single ? 0.25 : tall ? 0.393 : 0.305
      const foot = [
        at(spread),
        at(spread + side * 2, 2),
        at(spread + side * 2, -2),
        at(spread - 2.6),
        at(spread + 2.6),
        at(spread - 4.4, 2),
        at(spread + 4.4, -2),
        at(spread, -4),
        at(spread, 4),
      ].find((q) => clear(q, top, tivoli ? thick : tall ? 0.47 : 0.35))
      if (!foot) continue
      if (wide) rod(steel, head, top, inv ? 0.32 : 0.27, fine ? 6 : 4, fine && inv)
      column(foot, top, thick)
      if (tivoli && fine) {
        rod(steel, top, point(f, 0, -0.17), 0.125, 6)
        if (head[2] > 1.45) {
          const join = add(foot, mul(sub(top, foot), 0.58))
          for (const direction of [-1, 1]) {
            const brace = add(foot, mul(transverse, direction * Math.min(1.34, 0.42 * head[2])))
            if (clear(brace, join, 0.115)) rod(steel, brace, join, 0.115, 5)
          }
        }
      }
      const tie = add(foot, mul(sub(top, foot), 0.58))
      tops.push(tie)
      // Condor uses pairs of tubular legs with diagonal knees below the
      // crosshead. Keep diagonal members outside the hanging train.
      if (fine && inv && head[2] > 8) {
        const outside = at(spread + side * 3.8, (index % 2 ? 1 : -1) * 3.2)
        if (clear(outside, tie)) column(outside, tie, 0.275)
        const knee = add(top, mul(sub(foot, top), Math.min(0.4, 2.1 / head[2])))
        const cap = at(side * 1.3, 0, head[2])
        if (clear(knee, cap)) rod(steel, knee, cap, 0.18, 4)
      }
    }
    if (!tops.length) continue
    if (fine && tivoli) rod(rail, point(f, -0.46, -0.16), point(f, 0.46, -0.16), 0.17, 4)
    if (tops.length === 2 && tall && (k === 'goliath' || k === 'lost' || single) && clear(tops[0], tops[1]))
      rod(steel, tops[0], tops[1], 0.205, 4)
    if (fine && lift && single && previous.length === 2 && tops.length === 2 && f.s - last < 15) {
      const a = previous[index % 2],
        b = tops[index % 2]
      if (clear(a, b)) rod(steel, a, b, 0.19, 4)
    }
    previous = lift ? tops : []
    last = f.s
    index++
  }
  if (tivoli) {
    console.log('Drako', fine ? 'detail' : 'low', index, 'support frames')
    if (index < (fine ? 35 : 20)) throw Error('Missing Drako support frames')
  }
  // Edge walkway, handrail and posts along the lift. The shuttle has two spikes.
  if (fine) {
    let b: Frame | undefined
    for (const f of F) {
      if (!(open ? f.s < 48 || f.s > 236 : f.s >= r.lift && f.s < r.crest + (k === 'goliath' ? 14 : 0))) {
        b = undefined
        continue
      }
      if (b && f.s - b.s < (hybrid ? 3.5 : 2.6)) continue
      const h = inv ? -2.75 : -0.43,
        walk = k === 'lost' ? 2.04 : single ? 1.02 : 1.32
      if (b) {
        const start = point(b, -walk, h),
          end = point(f, -walk, h)
        const along = unit(sub(end, start)),
          up = unit(cross(along, add(b.left, f.left)))
        box(steel, mid(start, end), len(sub(end, start)) + 0.03, 0.79, 0.135, along, cross(up, along), up)
        rod(pier, point(b, -walk - 0.38, h + 0.94), point(f, -walk - 0.38, h + 0.94), 0.068, 4, true)
      }
      if (!inv) rod(steel, point(f, -walk - 0.38, h), point(f, -walk - 0.38, h + 0.94), 0.075, 4, true)
      if (!inv) {
        const edge = point(f, -walk, h - 0.06)
        const tie = point(f, 0, k === 'goliath' || k === 'lost' ? -1.03 : k === 'drako' ? -0.18 : -0.57)
        if (k !== 'untamed' && clear(edge, tie, 0.105)) rod(steel, edge, tie, 0.105, 4)
      } else {
        const edge = point(f, -walk - 0.38, h)
        const top = point(f, -walk - 0.38, 0.61)
        if (clear(edge, top, 0.09) && clear(top, point(f, 0, 0.61), 0.09)) {
          rod(steel, edge, top, 0.088, 5, true)
          rod(steel, top, point(f, 0, 0.61), 0.088, 5, true)
        }
      }
      b = f
    }
    if (open) {
      const pipe = p.get(slate)
      for (let i = 1; i < sampled.length; i++) {
        const a = sampled[i - 1],
          b = sampled[i]
        if (b.s > 12 && b.s < 43)
          for (let j = 0; j < 10; j++) {
            const v = (j * pi) / 5,
              w = ((j + 1) * pi) / 5
            const Q = (f: Frame, t: number) => point(f, 2.1 * Math.cos(t), 1 + 2.1 * Math.sin(t))
            pipe.quad(Q(a, v), Q(a, w), Q(b, w), Q(b, v))
          }
      }
    }
  }
  station(k, p, fine, steel, open && !fine ? rail : p.get(finish('station', spec[9])))
  return { parts: p.list(), motion: fine ? run(k, F) : undefined }
}
// La Grande Roue. The 2026 cloud resolves the plane of the wheel and
// 40 repeating cabin positions. Pivot height is relative to park ground.
function wheel(fine: boolean) {
  const fixed = parts(),
    rotor = fine ? parts() : fixed
  const blue = finish('cobalt', 0x116bb9),
    navy = finish('midnight', 0x123669),
    white = finish('neon-spokes', 0xf3f4ef),
    aqua = finish('lagoon', 0x18b6e1),
    rose = finish('neon-spiral', 0xdc206a)
  const u = unit([0.80931, 0.58738, 0]),
    v = cross(Z, u),
    hub: V3 = [284, 128.8, 24.45],
    zero: V3 = [0, 0, 0]
  const at = (x: number, y: number, z: number) => offset([hub[0], hub[1], z], u, x, v, y)
  const count = 40,
    radius = 20.55,
    pitch = (2 * pi) / count
  const radial = (a: number, r = radius, y = 0, c = fine ? zero : hub) =>
    offset(c, u, Math.sin(a) * r, v, y, Math.cos(a) * r)
  const tube = fixed.get(blue),
    trim = fixed.get(white),
    wall = fixed.get(navy)
  for (const s of [-1, 1]) {
    for (const dir of [-1, 1]) {
      const head = at(0, s * 2.08, hub[2])
      for (const [x, y] of [
        [17.1, 12.5],
        [19.9, 5.3],
      ]) {
        const foot = at(dir * x, s * y, 0.28)
        box(wall, foot, 1.9, 1.9, 0.56, u, v)
        rod(tube, foot, head, 0.49, fine ? 8 : 4)
        if (fine) {
          for (let j = 1; j <= 4; j++)
            rod(wall, add(foot, mul(sub(head, foot), j / 5)), add(foot, mul(sub(head, foot), j / 5 + 0.012)), 0.516, 8)
          rod(trim, at(dir * x, s * y, 0.6), at(0, s * 2.7, 23.5), 0.059, 4)
        }
      }
      rod(tube, at(dir * 17.1, s * 12.5, 0.55), at(dir * 19.9, s * 5.3, 0.55), 0.26, 5)
    }
    rod(wall, at(0, 1.74 * s, 24.45), at(0, 2.66 * s, 24.45), 1.01, 16, true)
  }
  rod(tube, at(0, -2.36, 24.45), at(0, 2.36, 24.45), 0.51, 12)
  // Two side platforms leave an open slot for the floor of a passing gondola.
  // Sample the underside of the boarding plinth throughout its footprint.
  // Four corner vertices alone make the map read the cars as foundation.
  for (let i = 0; i < 11; i++)
    for (let j = 0; j < 5; j++) {
      const x = 2 * i - 11,
        y = 1.8 * j - 4.5
      const a = at(x, y, 0),
        b = at(x + 2, y, 0),
        c = at(x + 2, y + 1.8, 0),
        d = at(x, y + 1.8, 0)
      wall.quad(a, d, c, b)
      const top = (p: V3) => add(p, mul(Z, 0.64))
      wall.quad(top(a), top(b), top(c), top(d))
      const edge = (p: V3, q: V3) => wall.quad(p, q, top(q), top(p))
      if (i === 0) edge(d, a)
      if (i === 10) edge(b, c)
      if (j === 0) edge(a, b)
      if (j === 4) edge(c, d)
    }
  for (const s of [-1, 1]) {
    box(tube, at(0, s * 2.88, 0.8), 20, 3.35, 0.72, u, v)
    for (let i = 0; i <= (fine ? 12 : 4); i++) {
      const x = 18 * (i / (fine ? 12 : 4) - 0.5)
      rod(wall, at(x, s * 4.5, 1.13), at(x, s * 4.5, 2.23), 0.065, 4)
    }
    rod(trim, at(-9, s * 4.5, 2.2), at(9, s * 4.5, 2.2), 0.077, 4)
    for (const dir of [-1, 1]) {
      if (fine)
        for (let i = 0; i < 7; i++)
          box(tube, at(dir * (10 + 0.28 * i), s * 2.9, (7 - i) * 0.08), 0.29, 3.3, (7 - i) * 0.16, u, v)
    }
  }
  const spokes = rotor.get(white),
    rim = rotor.get(navy)
  for (const side of [-1, 1]) {
    const y = side * 1.29
    for (let i = 0; i < count; i++) {
      const a = i * pitch,
        b = a + pitch
      rod(rim, radial(a, radius, y), radial(b, radius, y), 0.122, fine ? 6 : 3)
      rod(spokes, radial(a, 0.4, y), radial(a, radius, y), 0.072, fine ? 5 : 3)
      if (fine) {
        for (const r of [6.1, 14.4]) rod(spokes, radial(a, r, y), radial(b, r, y), 0.048, 4)
        for (const [r, t] of [
          [3, 6.1],
          [6.1, 14.4],
          [14.4, radius],
        ]) {
          const m = radial((a + b) / 2, (r + t) / 2, y)
          rod(spokes, radial(a, r, y), m, 0.031, 3)
          rod(spokes, m, radial(a, t, y), 0.031, 3)
        }
      }
    }
    const face = side * 2.8
    rod(rim, radial(0, 0, face - 0.11), radial(0, 0, face + 0.11), 1.19, 24, true)
    if (fine)
      for (let i = 0; i < 96; i++) {
        const p = (j: number) => radial(j * 0.245, 0.1 + 0.0107 * j, face + 0.13 * side)
        rod(rotor.get(rose), p(i), p(i + 1), 0.072, 4)
      }
  }
  const angle = (t: number) => turned({ start: 3, up: 7, down: 7, end: 102 }, 1, t)
  const nodes: NodeSpec[] = [],
    channels: ChannelSpec[] = [],
    times = Array.from({ length: 241 }, (_, i) => (105 * i) / 240)
  for (let i = 0; i < count; i++) {
    const a = i * pitch
    rod(rim, radial(a, radius, -1.34), radial(a, radius, 1.34), 0.091, 5)
    const car = fine ? parts() : fixed
    const base = fine ? zero : radial(a),
      local = (x: number, y: number, z: number) => offset(base, u, x, v, y, z)
    const disk = (mat: MaterialSpec, z: number, h: number, r: number) =>
      rod(car.get(mat), local(0, 0, z), local(0, 0, z + h), r, fine ? 10 : 6, true)
    disk(aqua, -2.57, 0.79, 1.02)
    disk(navy, -0.52, 0.23, 1.09)
    if (fine) {
      disk(navy, -2.67, 0.14, 0.95)
      disk(white, -1.85, 0.09, 1.04)
      disk(blue, -0.33, 0.16, 0.66)
      for (const s of [-1, 1]) {
        box(car.get(navy), local(0.66 * s, 0, -1.98), 0.34, 1.1, 0.37, u, v)
        for (const t of [-1, 1])
          rod(car.get(white), local(s * 0.66, t * 0.65, -1.83), local(s * 0.66, t * 0.65, -0.42), 0.047, 5)
      }
    } else for (const s of [-1, 1]) rod(trim, local(s * 0.82, 0, -1.82), local(s * 0.82, 0, -0.4), 0.072, 3)
    rod(car.get(navy), local(0, 0, -0.35), local(0, 0, 0.04), 0.13, 5)
    if (fine) {
      const values = times.map((t) => radial(a + angle(t), radius, 0, hub))
      channels.push({ node: nodes.length, path: 'translation', values })
      nodes.push({ parts: car.list(), translation: values[0], name: 'Gondola ' + (i + 1) })
    }
  }
  if (!fine) return { parts: fixed.list() }
  channels.push({ node: nodes.length, path: 'rotation', values: times.map((t) => axisAngle(v, angle(t))) })
  nodes.push({ name: 'Rim and spokes', parts: rotor.list(), translation: hub })
  return {
    parts: fixed.list(),
    motion: { nodes, animation: { name: 'La Grande Roue', times, channels }, report: '40 level gondolas, 105 s per turn' },
  }
}
// Crazy River. Six connected OSM ways, in sailing order. Distances below
// are plan metres. Keep the two abrupt changes of direction at the disks.
function river(fine: boolean) {
  const p = parts(),
    steel = finish('trestles', 0x486658),
    teal = finish('flume', 0x619c99),
    water = finish('water', 0x49acca),
    bark = finish('boards', 0x935e3c),
    shingle = finish('shingles', 0x56413a),
    belt = finish('conveyor', 0x314047)
  const frame = p.get(steel),
    sides = p.get(teal),
    stream = p.get(water),
    oak = p.get(bark),
    roof = p.get(shingle),
    chain = p.get(belt)
  const trim = fine ? p.get(cream) : oak
  const d = [0]
  for (let i = 1; i < path.length; i++)
    d.push(d.at(-1)! + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]))
  const first = d[14],
    second = d[40],
    total = d.at(-1)!
  const grade = [
    [0, 0.84],
    [65, 0.84],
    [68, 1.3],
    [88, 8.52],
    [91, 9],
    [102, 9],
    [105, 8.6],
    [119, 1.69],
    [123, 1],
    [128, 0.84],
    [209, 0.84],
    [211, 1.38],
    [220, 6.04],
    [222, 6.48],
    [231, 6.48],
    [234, 5.97],
    [244, 1.36],
    [247, 0.84],
    [314, 0.84],
    [317, 1.32],
    [357, 15.4],
    [361, 15.94],
    [399, 15.94],
    [402, 15.63],
    [405, 14.01],
    [411, 8.87],
    [414, 7.89],
    [417, 7.71],
    [422, 8.05],
    [426, 7.5],
    [438, 1.74],
    [441, 1.14],
    [445, 0.84],
    [total, 0.84],
  ]
  function raw(s: number): V3 {
    s = (s + total) % total
    const i = Math.max(
        1,
        d.findIndex((x) => x >= s),
      ),
      u = (s - d[i - 1]) / (d[i] - d[i - 1])
    const j = Math.max(
        1,
        grade.findIndex(([x]) => x >= s),
      ),
      [x, h] = grade[j - 1],
      [y, k] = grade[j]
    return [
      path[i - 1][0] * (1 - u) + path[i][0] * u,
      path[i - 1][1] * (1 - u) + path[i][1] * u,
      h + ((k - h) * (s - x)) / (y - x),
    ]
  }
  // Smooth the watercourse at the mapped vertices, except at each pivot.
  function pos(s: number) {
    const w = Math.min(1.48, Math.abs(s - first), Math.abs(s - second))
    return mul(add(add(raw(s - w), raw(s + w)), mul(raw(s), 2)), 0.25)
  }
  function section(s: number) {
    const c = pos(s),
      t = unit(sub(pos(s + 0.34), pos(s - 0.34))),
      l = unit(cross(Z, t))
    return { s, c, t, l, at: (x: number, z: number) => offset(c, l, x, Z, z) }
  }
  const lift = (s: number) => (s >= 66 && s < 91) || (s >= 209 && s < 222) || (s >= 315 && s < 360)
  const ring = (s: number) => [first, second].some((v) => Math.abs(v - s) < 2.57)
  const sample = Array.from({ length: Math.ceil(total) }, (_, i) => section(i))
  for (const [a, b] of [
    [0, first - 2.55],
    [first + 2.55, second - 2.55],
    [second + 2.55, total],
  ]) {
    const n = Math.ceil((b - a) / (fine ? 1.06 : 2.72))
    let prev = section(a)
    for (let i = 1; i <= n; i++) {
      const cur = section(a + ((b - a) * i) / n),
        s = (cur.s + prev.s) / 2
      const strip = (part: Part, x: number, y: number, u: number, v: number) =>
        part.quad(prev.at(x, y), cur.at(x, y), cur.at(u, v), prev.at(u, v))
      strip(lift(s) ? chain : stream, -1.03, 0, 1.03, 0)
      strip(frame, 1, -0.84, -1, -0.84)
      for (const side of [-1, 1]) {
        const outline = [
          [1.03, 0],
          [1.13, 0.53],
          [1.28, 0.53],
          [1.12, -0.84],
          [1, -0.84],
        ]
        for (let j = 1; j < outline.length; j++) {
          const [x, y] = outline[j - 1],
            [u, v] = outline[j]
          if (side > 0) strip(sides, x, y, u, v)
          else strip(sides, -u, v, -x, y)
        }
        if (fine) {
          rod(sides, prev.at(side * 1.22, 0.55), cur.at(side * 1.22, 0.55), 0.074, 5)
          if (i % 3 === 0) rod(frame, cur.at(side * 1.25, 0.48), cur.at(side * 1.12, -0.61), 0.077, 4)
        }
      }
      if (fine && lift(s)) {
        for (const x of [-0.89, 0.89]) rod(frame, prev.at(x, 0.064), cur.at(x, 0.064), 0.082, 5)
        rod(oak, prev.at(-1.69, -0.02), cur.at(-1.69, -0.02), 0.45, 4)
        rod(trim, prev.at(-2.01, 1.17), cur.at(-2.01, 1.17), 0.062, 4)
        if (i % 2 === 0) rod(frame, cur.at(-2.01, -0.02), cur.at(-2.01, 1.2), 0.073, 4)
      }
      prev = cur
    }
  }
  // Skip a bent where a lower stretch of water or a tunnel needs the opening.
  let last = -6
  for (const f of sample) {
    if (f.s - last < (fine ? 4.7 : 8.6) || ring(f.s) || f.c[2] < 1.4) continue
    const feet = [f.at(-1.34, -0.88), f.at(1.34, -0.88)]
    if (
      sample.some(
        (g) =>
          Math.abs(f.s - g.s) > 8 && g.c[2] < f.c[2] && feet.some((a) => Math.hypot(g.c[0] - a[0], g.c[1] - a[1]) < 2.32),
      )
    )
      continue
    last = f.s
    rod(frame, ...(feet as [V3, V3]), 0.22, 5)
    for (const [i, foot] of feet.entries()) {
      const base: V3 = [foot[0], foot[1], 0]
      rod(frame, base, foot, 0.19, fine ? 6 : 4)
      if (fine) {
        const capHeight = Math.max(0.4, foundationGrade('river', base) + 0.16)
        if (capHeight < foot[2] - 0.15) rod(frame, base, add(base, [0, 0, capHeight]), 0.36, 6, true)
        if (foot[2] > 3) rod(frame, add(base, [0, 0, foot[2] * 0.63]), feet[1 - i], 0.111, 4)
      }
    }
  }
  // Gabled sheds, open portals and boarded side walls. Keep both turntable
  // approaches open below the eaves, including the oblique exit.
  function shed(s: number, length: number, width: number, station = false) {
    const f = section(s),
      t = unit(cross(section(station ? s : s === first ? s - 4 : s + 4).l, Z)),
      l = cross(Z, t),
      h = station ? 4.1 : 3.18
    const at = (x: number, y: number, z: number) => offset(f.c, t, x, l, y, z)
    const rise = width * 0.213
    if (!station) {
      box(roof, at(0, 0, -0.96), length, width, 0.42, t, l)
      if (fine) {
        // Keep portals clear where either approach cuts the cladding.
        for (const side of [-1, 1])
          for (const end of [true, false]) {
            const span = end ? width : length,
              n = Math.ceil(span / 0.51)
            for (let i = 0; i < n; i++) {
              const along = ((i + 0.5) / n - 0.5) * span
              const c = at(end ? (side * length) / 2 : along, end ? along : (side * width) / 2, 0.67)
              if (sample.some((g) => Math.hypot(c[0] - g.c[0], c[1] - g.c[1]) < 2.12)) continue
              box(i % 3 === 0 ? roof : oak, c, end ? 0.17 : span / n, end ? span / n : 0.17, 3.04, t, l)
            }
          }
      }
    }
    for (const side of [-1, 1]) {
      const r = unit(add(l, mul(Z, -side * 0.426))),
        n = cross(t, r)
      box(roof, at(0, width * 0.25 * side, h + rise * 0.5), length + 0.94, width * 0.56 + 0.39, 0.25, t, r, n)
      if (fine) {
        for (let i = 0; i <= Math.ceil(length); i++)
          box(
            oak,
            at((i / Math.ceil(length)) * length - length / 2, width * 0.25 * side, h + rise * 0.5 + 0.145),
            0.082,
            width * 0.55 + 0.33,
            0.064,
            t,
            r,
            n,
          )
      }
      const y = width * 0.5 * side
      for (const dir of [-1, 1]) {
        const x = length * 0.5 * dir
        rod(oak, at(x, y, -f.c[2]), at(x, y, h), 0.225, 4)
        rod(trim, at(x, y, h), at(x, 0, h + rise), 0.14, 4)
        if (fine) rod(oak, at(x, y, h - 0.94), at(x, y * 0.63, h), 0.14, 4)
      }
      if (station) {
        box(oak, at(0, side * (width / 4 + 0.72), -0.12), length, width / 2 - 1.42, 0.51, t, l)
        box(oak, at(0, y, 1.73), length, 0.21, 4.2, t, l)
        if (fine)
          for (let i = 0; i <= 19; i++) {
            const x = (i / 19 - 0.5) * length
            box(roof, at(x, y + side * 0.13, 1.77), 0.08, 0.12, 4.14, t, l)
            if (i % 3 === 1) box(chain, at(x, y + side * 0.17, 2.38), 1.35, 0.17, 1.01, t, l)
          }
      } else box(oak, at(0, y, h - 0.66), length, 0.22, 1.41, t, l)
      const x = length * 0.5 * side
      box(oak, at(x, 0, h - 0.47), 0.21, width, 0.99, t, l)
      if (side > 0) oak.tri(at(x, -width / 2, h), at(x, width / 2, h), at(x, 0, h + rise))
      else oak.tri(at(x, width / 2, h), at(x, -width / 2, h), at(x, 0, h + rise))
      if (fine) {
        box(roof, at(x + side * 0.14, 0, h + 0.25), 0.15, 3.8, 1.15, t, l)
        for (let j = -2; j <= 2; j++)
          rod(trim, at(x + side * 0.23, j * 0.66, h + 0.23), at(x + side * 0.31, j * 0.66, h + 0.23), 0.23, 9, true)
      }
    }
  }
  shed(16, 20, 10.48, true)
  for (const s of [first, second]) {
    const c = pos(s)
    rod(frame, add(c, [0, 0, -0.96]), add(c, [0, 0, -0.1]), 2.97, 24, true)
    rod(stream, add(c, [0, 0, -0.1]), c, 2.96, 24, true)
    shed(s, 7.55, 7.2)
  }
  // Weathered barrel roofs over the two transfer runs.
  for (const [a, b] of [
    [75, first - 3.5],
    [first + 3.5, 116],
    [210, second - 3.6],
    [second + 3.6, 244],
  ]) {
    let prev = section(a)
    const n = Math.ceil((b - a) / (fine ? 1.96 : 5))
    for (let i = 1; i <= n; i++) {
      const cur = section(a + ((b - a) * i) / n)
      for (const side of [-1, 1]) {
        const x = side * 1.6
        oak.quad(prev.at(x, -0.3), prev.at(x, 2), cur.at(x, 2), cur.at(x, -0.3))
        if (fine) rod(roof, cur.at(x, -0.46), cur.at(x, 2.03), 0.12, 4)
      }
      const arch = (f: ReturnType<typeof section>, a: number) => f.at(1.78 * Math.cos(a), 1.96 + 0.8 * Math.sin(a))
      const pieces = fine ? 10 : 4
      for (let j = 0; j < pieces; j++) {
        const a = (pi * j) / pieces,
          b = (pi * (j + 1)) / pieces
        roof.quad(arch(prev, a), arch(prev, b), arch(cur, b), arch(cur, a))
        if (fine && i % 2 === 0) rod(oak, arch(cur, a), arch(cur, b), 0.082, 4)
      }
      prev = cur
    }
  }
  if (!fine) return { parts: p.list() }
  const craft = parts(),
    log = craft.get(finish('cedar', 0xbe713b)),
    hoops = craft.get(belt),
    ends = craft.get(finish('end-grain', 0xf3bd7b))
  box(log, [0, 0, 0.22], 3.72, 1.18, 0.37)
  for (const dir of [-1, 1]) {
    rod(log, [-1.95, dir * 0.54, 0.47], [1.95, dir * 0.54, 0.47], 0.162, 8, true)
    rod(log, [dir * 1.52, 0, 0.48], [dir * 1.98, 0, 0.48], 0.565, 12, true)
    rod(ends, [dir * 1.98, 0, 0.48], [dir * 2.01, 0, 0.48], 0.465, 12, true)
    for (const r of [0.22, 0.38])
      for (let i = 0; i < 12; i++) {
        const ring = (j: number): V3 => [2.02 * dir, r * Math.cos((j * pi) / 6), 0.48 + r * Math.sin((j * pi) / 6)]
        rod(log, ring(i), ring(i + 1), 0.023, 3)
      }
    rod(hoops, [dir * 1.68, 0, 0.48], [dir * 1.78, 0, 0.48], 0.58, 12)
  }
  for (const x of [-1.25, -0.45, 0.35, 1.15]) box(hoops, [x, 0, 0.59], 0.12, 0.99, 0.47)
  for (const { part } of craft.list())
    for (let j = 0; j < part.pos.length; j += 3) {
      part.pos[j] *= 0.93
      part.pos[j + 2] *= 0.84
    }
  // Estimated 204 s circuit. Hold the log on each transfer disk while
  // yaw changes, keeping the bow trailing between the two turntables.
  const schedule = [
    [0, 0],
    [17, 30],
    [31, 65],
    [44, first],
    [50, first],
    [53, 103],
    [56, 124],
    [61, 144],
    [88, 208],
    [97, second],
    [103, second],
    [106, 233],
    [109, 248],
    [134, 314],
    [157, 360],
    [170, 399],
    [172, 412],
    [173, 422],
    [175, 442],
    [180, 470],
    [191, 500],
    [204, total],
  ]
  const times = Array.from({ length: 817 }, (_, i) => i / 4),
    channels: ChannelSpec[] = [],
    nodes: NodeSpec[] = []
  // Fit the chord between bow and stern in bends. The centre of a long
  // rigid log travels inside the waterline on a tight turn.
  const float = (s: number) => {
    const span = Math.min(1.63, Math.abs(s - first), Math.abs(s - second))
    const a = pos(s - span),
      b = pos(s + span),
      p = pos(s)
    return { p: add(mul(p, 0.35), mul(mid(a, b), 0.65)), t: span > 0.001 ? unit(sub(b, a)) : section(s).t }
  }
  const yaw = (s: number, back: boolean) => {
    const t = float(s).t
    return Math.atan2(t[1], t[0]) + (back ? pi : 0)
  }
  for (let node = 0; node < 4; node++) {
    const positions: V3[] = [],
      rotations: Quat[] = []
    for (const time of times) {
      const t = (time + node * 51) % 204,
        i = Math.max(
          1,
          schedule.findIndex(([a]) => a >= t),
        )
      const [a, x] = schedule[i - 1],
        [b, y] = schedule[i],
        u = (t - a) / (b - a),
        s = x + (y - x) * u
      const back = s > first && s <= second
      let angle = yaw(s, back),
        pitch = Math.asin(float(s).t[2]) * (back ? -1 : 1)
      if (x === y) {
        const incoming = yaw(s - 1.1, s === second),
          delta = yaw(s + 1.1, s === first) - incoming
        angle = incoming + Math.atan2(Math.sin(delta), Math.cos(delta)) * u * u * (3 - 2 * u)
        pitch = 0
      } else if (Math.min(Math.abs(s - first), Math.abs(s - second)) < 0.5)
        angle = yaw(s + (s === y || Math.abs(s - y) < 0.5 ? -1 : 1), back)
      const c = Math.cos(angle / 2),
        z = Math.sin(angle / 2),
        h = Math.cos(pitch / 2),
        m = Math.sin(pitch / 2)
      const q: Quat = [z * m, -c * m, z * h, c * h],
        prev = rotations.at(-1)
      if (prev && q.reduce((n, v, i) => n + v * prev[i], 0) < 0) for (let j = 0; j < 4; j++) q[j] *= -1
      positions.push(add(float(s).p, [0, 0, 0.088]))
      rotations.push(q)
    }
    nodes.push({ parts: craft.list(), name: 'Log ' + (node + 1), translation: positions[0], rotation: rotations[0] })
    channels.push({ node, path: 'translation', values: positions }, { node, path: 'rotation', values: rotations })
  }
  // Slatted decks turn with the log, then return to the entry bearing
  // after its stern has cleared the disk. Each boat is 51 seconds apart.
  for (const [s, start] of [
    [first, 44],
    [second, 97],
  ]) {
    const deck = parts()
    box(deck.get(belt), [0, 0, 0.032], 5.19, 1.56, 0.058)
    for (let i = -6; i <= 6; i++) box(deck.get(steel), [i * 0.4, 0, 0.061], 0.16, 1.68, 0.04)
    const a = yaw(s - 1.1, s === second),
      delta = yaw(s + 1.1, s === first) - a
    const values = times.map((t) => {
      const phase = (t - start + 204) % 51
      const u = Math.max(0, Math.min(1, phase / 6, (16 - phase) / 6))
      return axisAngle(Z, a + Math.atan2(Math.sin(delta), Math.cos(delta)) * u * u * (3 - 2 * u))
    })
    channels.push({ node: nodes.length, path: 'rotation', values })
    nodes.push({
      parts: deck.list(),
      name: 'Turntable ' + (s === first ? '1' : '2'),
      translation: pos(s),
      rotation: values[0],
    })
  }
  return {
    parts: p.list(),
    motion: { nodes, animation: { name: 'Crazy River', times, channels }, report: '4 logs, 2 turntables, 204 s' },
  }
}

// Street coordinates along the BAG frontage. Origin at the globe basin.
// The entrance facade and its curved opening follow Thijslandsmeer, 2026.
// Shop bays are an interpretation of the older street and night photos.
const A = unit([0.818, 0.575, 0]),
  B = cross(Z, A),
  plaza: V3 = [445, -108, 0]
const uv = (u: number, v: number, h = 0) => offset(plaza, A, u, B, v, h)
function street(key: string, fine: boolean) {
  const P = parts(),
    yellow = P.get(finish('saffron', 0xf3c05b)),
    red = P.get(finish('crimson', 0xcc3430)),
    blue = P.get(finish('midnight', 0x284892)),
    white = P.get(cream),
    roof = P.get(graphite),
    stone = P.get(pal.stone)
  const glass = P.get({ ...pal.window, panes: true }),
    light = P.get(pal.entrance)
  const block = (p: Part, x: number, y: number, w: number, d: number, z: number, h: number) =>
    box(p, uv(x, y, z + h / 2), w, d, h, A, B)
  let pane = 0
  function window(p: V3, x: V3, w: number, h: number) {
    const at = (a: number, b: number) => add(p, add(mul(x, a), mul(Z, b))),
      u = pane++ % 240
    glass.quad(at(-w / 2, 0), at(w / 2, 0), at(w / 2, h), at(-w / 2, h), [
      [u, 0],
      [u + 0.95, 0],
      [u + 0.95, 0.95],
      [u, 0.95],
    ])
  }
  if (key === 'main') {
    // Entrance and office wings, Emporium frontage and Hall of Fame.
    for (const [x, y, w, d, h] of [
      [-34.7, 25.15, 36, 12.4, 4],
      [-22.7, 33.3, 12, 4, 7.7],
      [-10.5, 26, 12.4, 26.4, 5.9],
      [-14.6, 57.1, 4.4, 35.9, 4.2],
      [-10.7, 83, 4.6, 32, 6.1],
      [-1.7, 136.4, 33.6, 16.3, 8.5],
      [-10.6, 113.6, 15.8, 29.3, 8.55],
      [6.3, 113.6, 18.1, 29.3, 6.5],
    ]) {
      block(stone, x, y, w, d, 0, h)
      block(roof, x, y, w + 0.2, d + 0.2, h, 0.32)
      if (fine) for (const s of [-1, 1]) block(white, x, y + (s * d) / 2, w, 0.21, h + 0.3, 0.23)
    }
    for (let i = 0; i < 5; i++) block(white, -9.6 + i * 5.1, 136.45, 0.2, 16, 8.8, 0.22)
    // Angled storefront, with the chamfer around the end shop.
    const path = [
      [-4.3, 39.2],
      [0.8, 42.5],
      [1.8, 53.2],
      [-3, 57.9],
      [-1.2, 99.1],
    ]
    for (let i = 1; i < path.length; i++) {
      const [x0, y0] = path[i - 1],
        [x1, y1] = path[i],
        a = uv(x0, y0),
        b = uv(x1, y1),
        along = unit(sub(b, a)),
        out = cross(along, Z),
        w = len(sub(a, b)),
        n = Math.round(w / 4.2),
        h = i === 2 ? 8.7 : 7.6
      const footprint = [uv(-12.6, y0), a, b, uv(-12.6, y1)]
      const top = footprint.map((v) => add(v, mul(Z, h)))
      yellow.loft([footprint, top])
      white.cap(top, true)
      const f = (t: number, d: number, z: number) => offset(a, along, t, out, d, z)
      box(white, f(w / 2, 0.12, h - 0.18), 0.36, w, 0.45, out, along)
      box(i === 2 ? red : yellow, f(w / 2, 0.48, 3.55), 1.2, w, 0.7, out, along)
      for (let j = 0; j < n; j++) {
        const u = ((j + 0.5) * w) / n
        window(f(u, 0.04, 0.3), along, w / n - 0.54, 2.7)
        window(f(u, 0.04, 4.45), along, w / n - 0.95, 2.1)
        box(white, f((j * w) / n, 0.1, h / 2), 0.42, 0.34, h, out, along)
        if (fine) {
          box(white, f(u, 0.1, 1.68), 0.16, 0.11, 2.8, out, along)
          box(white, f(u, 0.1, 5.5), 0.17, 0.13, 2.2, out, along)
          box(white, f(u, 0.28, 4.37), 0.68, w / n - 0.4, 0.17, out, along)
          for (let v = -1; v < 2; v++) box(light, f(u + v * 0.78, 1.1, 3.52), 0.1, 0.35, 0.16, out, along)
        }
      }
    }
    for (let i = 0; i < 9; i++) {
      block(white, -10.65, 100.5 + 3.1 * i, 15.7, 0.16, 8.85, 0.15)
      block(white, 6.3, 100.5 + 3.1 * i, 18.05, 0.16, 6.8, 0.15)
    }
    for (const [y, s] of [
      [99, -1],
      [144.6, 1],
    ]) {
      const along = mul(A, -s)
      for (let i = 0; i < 5; i++) {
        let x = -13.6 + i * 6
        block(i % 2 ? stone : yellow, x, y, 5.97, 0.45, 0, 8.9)
        window(uv(x, y + s * 0.26, 0.25), along, 5.34, 2.95)
        block(white, x - 2.93, y, 0.45, 0.79, 0, 9.3)
        if (fine) {
          block(roof, x, y + s * 0.29, 0.16, 0.13, 0.24, 3)
          for (let j = 0; j < 12; j++) {
            const at = (u: number) => uv(x + 2.55 * Math.cos(u), y + s * 0.3, 4.9 + 2.55 * Math.sin(u))
            rod(red, at((j * pi) / 12), at(((j + 1) * pi) / 12), 0.15, 5)
          }
        }
      }
      block(roof, -1.6, y + s * 0.44, 30.5, 1.3, 3.2, 0.46)
      block(white, -1.6, y, 31, 0.85, 8.8, 0.5)
      if (fine) letters(light, 'HALL OF FAME', uv(-1.6, y + s * 0.78, 3.93), along, 0.95)
    }
    for (let j = 0; j < 8; j++) window(uv(-49 + j * 4, 18.88, 1), A, 2.6, 1.9)
    block(roof, -4, 21.8, 12, 5.9, 5.5, 0.65)
    // Glazed return at the shop corner.
    for (let j = 0; j < 3; j++) window(uv(-4.25, 28 + 4 * j, 0.25), B, 3.5, 2.65)
  }
  if (key === 'gate') {
    const c = uv(11.25, 18.1),
      at = (x: number, y: number, h: number) => add(c, [x, y, h])
    const arch = (x: number, y: number, w: number, d: number, z: number, h: number, q = yellow) =>
      box(q, at(x, y, z + h / 2), w, d, h)
    for (const side of [-1, 1]) {
      arch(3.62 * side, 0, 2.24, 4.55, 0, 13.8)
      arch(4.65 * side, -0.04, 0.74, 4.85, 0, 9.55)
      arch(5.2 * side, 0, 0.62, 4.62, 0, 7.95)
      arch(8.1 * side, 0.25, 5.4, 4.05, 0, 5.2)
      arch(8.1 * side, 0.25, 5.6, 4.4, 5.2, 0.48, roof)
      arch(8.1 * side, -1.9, 5.42, 0.42, 2.7, 0.58, red)
      window(at(8.1 * side, -1.81, 0.18), X, 4.81, 2.47)
      if (fine) {
        arch(side * 4.11, -2.34, 0.27, 0.25, 0, 9.1, red)
        arch(side * 3.0, -2.31, 0.33, 0.15, 0, 3.53, white)
        for (let i = 0; i < 5; i++) arch(side * (5.8 + i * 1.14), -1.89, 0.1, 0.18, 0, 2.75, roof)
      }
    }
    // Fill the spandrel with a real curved soffit, open end to end.
    const arc = (t: number, y: number, r = 2.5) => at(r * Math.cos(t), y, 3.04 + r * Math.sin(t))
    const n = fine ? 32 : 12
    for (let j = 0; j < n; j++) {
      const a = (j * pi) / n,
        b = ((j + 1) * pi) / n
      for (const side of [-1, 1]) {
        const y = 2.275 * side,
          L = arc(a, y),
          R = arc(b, y),
          u = at(2.5 * Math.cos(a), y, 6),
          v = at(2.5 * Math.cos(b), y, 6)
        if (side > 0) yellow.quad(L, R, v, u)
        else yellow.quad(R, L, u, v)
      }
      white.quad(arc(b, -2.275), arc(a, -2.275), arc(a, 2.275), arc(b, 2.275))
      if (fine) rod(yellow, arc(a, -2.32, 2.69), arc(b, -2.32, 2.69), 0.23, 6)
    }
    arch(0, 0, 5, 4.55, 6, 7.8)
    for (let j = 0; j < 3; j++) arch(0, 0, 7.85 - j * 1.81, 4.55, 13.8 + 0.65 * j, 0.65)
    rod(yellow, at(0, -2.275, 15.1), at(0, 2.275, 15.1), 1.61, 24, true)
    for (const side of [-1, 1]) {
      const W = [
        [-2.35, 12.55],
        [-1, 9.35],
        [0, 10.64],
        [1, 9.35],
        [2.35, 12.55],
      ]
      for (let i = 1; i < W.length; i++)
        rod(red, at(W[i - 1][0], side * 2.52, W[i - 1][1]), at(W[i][0], side * 2.52, W[i][1]), 0.76, 6, true)
      if (fine) letters(red, 'WALIBI', at(0, side * 2.55, 7.05), mul(X, -side), 1.26)
    }
  }
  if (key === 'globe') {
    const center = add(plaza, [0, 0, 3.54])
    rod(yellow, plaza, add(plaza, [0, 0, 0.58]), 3.83, 32, true)
    rod(P.get(pal.glass), add(plaza, [0, 0, 0.58]), add(plaza, [0, 0, 0.61]), 3.43, 32, true)
    rod(blue, add(plaza, [0, 0, 0.59]), add(plaza, [0, 0, 1.49]), 0.87, 12, true)
    const globe = (a: number, b: number) =>
      add(center, [2.06 * Math.cos(a) * Math.cos(b), 2.06 * Math.sin(a) * Math.cos(b), 2.06 * Math.sin(b)])
    const n = fine ? 24 : 12
    for (let i = 0; i < n; i++)
      for (let j = 0; j < 12; j++) {
        const a = (i * 2 * pi) / n,
          b = ((j - 6) * pi) / 12
        rod(blue, globe(a, b), globe(a, b + pi / 12), 0.066, 4)
        if (j % 3 === 0 && j) rod(blue, globe(a, b), globe(a + (2 * pi) / n, b), 0.071, 4)
      }
    if (fine) {
      letters(red, 'WALIBI', add(center, [0, -2.12, -0.25]), X, 0.69)
      letters(red, 'HOLLAND', add(center, [0, -2.06, -0.83]), X, 0.39)
      for (let j = 0; j < 24; j++) {
        const a = (2 * pi * j) / 24,
          at = (t: number) =>
            add(plaza, [(2.75 - 0.55 * t) * Math.cos(a), (2.75 - 0.55 * t) * Math.sin(a), 0.58 + 1.94 * t * (1 - t)])
        for (let i = 0; i < 5; i++) rod(white, at(i / 5), at((i + 1) / 5), 0.05, 4)
      }
    }
  }
  if (key === 'kiosk') {
    const b = uv(22.15, 47.46)
    rod(roof, b, add(b, [0, 0, 6.8]), 4.72, 24, true)
    for (let j = 0; j < 14; j++) {
      const a = (j * 2 * pi) / 14,
        x: V3 = [Math.cos(a), Math.sin(a), 0],
        t = cross(Z, x)
      window(add(add(b, mul(x, 4.76)), [0, 0, 0.65]), t, 1.81, 2.8)
      if (fine) rod(white, add(b, mul(x, 4.74)), add(add(b, mul(x, 4.74)), [0, 0, 4]), 0.08, 4)
    }
    for (let h of [3.7, 6.7]) rod(white, add(b, [0, 0, h]), add(b, [0, 0, h + 0.25]), 4.98, 24, true)
    rod(roof, add(b, [0, 0, 6.95]), add(b, [0, 0, 7.6]), 3.71, 24, true)
  }
  return { parts: P.list() }
}
function letters(p: Part, str: string, c: V3, x: V3, h: number) {
  const font: Record<string, string> = {
    D: '07003041463707',
    R: '07003041432303 2347',
    K: '0007 400447',
    N: '07004740',
    A: '072047 1545',
    B: '07003041433203434707',
    E: '40000747 0333',
    F: '400007 0333',
    H: '0007 4047 0343',
    I: '2027',
    L: '000747',
    M: '0700234047',
    O: '1030414637160110',
    W: '0017243740',
  }
  for (let i = 0; i < str.length; i++) {
    const pos = (n: string, j: number) =>
      add(
        c,
        add(mul(x, (((i - (str.length - 1) / 2) * 6 + Number(n[j]) - 2) * h) / 7), mul(Z, ((7 - Number(n[j + 1])) * h) / 7)),
      )
    for (const seq of (font[str[i]] || '').split(' '))
      for (let j = 2; j < seq.length; j += 2) rod(p, pos(seq, j - 2), pos(seq, j), h * 0.106, 6, true)
  }
}

export function generate(k:Key|'wheel'|'river'|'main'|'gate'|'globe'|'kiosk',name:string,anchor:number[],datum:number,extra:Record<string,unknown>){
  const make = (fine:boolean): { parts: CarParts; motion?: GlbOptions & { report: string } } => {
    if (k === 'wheel') return wheel(fine)
    if (k === 'river') return river(fine)
    if (k === 'main' || k === 'gate' || k === 'globe' || k === 'kiosk') return street(k,fine)
    return coaster(k,fine)
  }
  const model={license:'CC-BY-4.0'}
  const attribution="Adapted from AHN6 (2026), Actueel Hoogtebestand Nederland, CC BY 4.0. Beeldmateriaal / PDOK. Map data © OpenStreetMap contributors, ODbL 1.0."
  for (const fine of [false, true]) {
    const { parts, motion } = make(fine)
    for (const { part } of parts)
      for (let i = 0; i < part.pos.length; i += 3) {
        part.pos[i] -= anchor[0]
        const z = part.pos[i + 1]
        part.pos[i + 1] = z < 0.001 ? 0 : z + datum
        part.pos[i + 2] += anchor[1]
      }
    if (motion) {
      const local = (p: V3): V3 => [p[0] - anchor[0], p[1] - anchor[1], p[2] + datum]
      for (const node of motion.nodes!) node.translation = local(node.translation!)
      for (const c of motion.animation!.channels) if (c.path === 'translation') c.values = c.values.map(local)
    }
    const bytes = writeGlb(
      name,
      parts,
      { license: model.license, attribution, frame: 'Y up, -Z north, +X east, metres', bearing: 0, ...extra },
      motion,
    )

    writeFileSync('models/walibi-'+k+(fine?'.detail':'')+'.glb',bytes)
  }
}
