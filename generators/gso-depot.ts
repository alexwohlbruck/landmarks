/**
 * J. Douglas Galyon Depot, the former Southern Railway passenger station, 236
 * East Washington Street, Greensboro, North Carolina. Fellheimer & Wagner, 1927.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-depot.ts
 *
 * Writes the low and the detail model. Frame: x along Washington Street, y
 * toward it (bearing 2.164), metres about the middle of OSM way/264852482.
 * Heights in the code are above the pavement at the portico; the model's y = 0 is
 * the lowest ground of the footprint, 0.2 m lower, and walls run down to it. The map's
 * terrain climbs about 3.3 m to the bus yard on the track side, so the backs of
 * the concourse and of the west range stand partly in the ground, as they do.
 *
 * HEIGHTS (no lidar covers Greensboro; no height is published). Camera fit of six
 *   2019 photos solved together with the OSM outline: balustrade 10.5 +/- 0.15,
 *   name panel 10.7, cornice 9.0, architrave 7.6, wings 6.3, side ranges 5.9,
 *   south-east pavilion 8.2 +/- 0.4 with its string course at 4.6. Brick courses
 *   come out at 63 mm, as they should (about 67 mm is usual).
 * SHADOWS in the 2016-19 orthophoto, scaled on the east wing (6.33 m): concourse
 *   7.8 (drawn 8.2, level with the pavilion), west range 8.1, its end block 12.5
 *   +/- 1, link 7.6. The brick stack: 21.3 from its shadow, 21.9 from a photo
 *   taken on the platform; drawn 21 +/- 1.5.
 * PLAN: OSM, which agrees with NC OneMap orthophotos; the split of the concourse
 *   and the west range into blocks, and the roof plant, are read from those.
 * TRACK SIDE: one platform photo of 2012 shows brick, a long flat canopy, four
 *   groups of glazed doors with small windows above, and plain windows further
 *   east; their places are good to about 4 m.
 * ESTIMATED: depth of the arched recess (2.4 m, from the arch's own proportions),
 *   the hall's walls (9.0) and its four lunettes a side, which are photographed
 *   only from inside; the ledge along the north of the concourse.
 * UNSEEN: the west range from any side, the north of the concourse, the court
 *   behind the west wing. Drawn as plain brick blocks.
 * NOT PART OF IT: the two platforms, their canopies and the tracks (own OSM ways,
 *   beyond the bus yard) and the bus shelter roofs behind (ways 1049104693 and
 *   1049104694). There is no clock on the outside.
 * LEFT OUT: brick bond, glazing bars finer than the main sashes, carving of
 *   medallions and capitals, tenants' signs, "The J. Douglas Galyon Depot" in 10 cm
 *   letters over the doors, lamp posts, the flag shown on old postcards.
 *
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: SOUTHERN
 *   RAILWAY is cut in the parapet in 40 cm roman capitals, traced from a photo
 *   rectified through its solved camera; too small for the low model.
 * METAL: none; no surface is bare metal. NIGHT: windows, and the globe lamps of the
 *   portico, which are lit in the photos.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Warren LeMay, CC0 (11 Oct 2019): J._Douglas_Galyon_Depot_(Southern_Railway_
 *     Station),_Greensboro,_NC_(...).jpg: 48992661883, 48992664978, 48992665703,
 *     48992666208, 48992666808, 48993208806, 48993209786, 48993405427,
 *     48992665448; inside 48993403477, 48992664173
 *   Mark Hogan, CC BY-SA 2.0: flickr.com/photos/48418364@N00/7003521505 (platform)
 *   UNC Libraries Commons, public domain mark: flickr.com/photos/122654055@N06/
 *     22680609227 (postcard: the stack, the hall and the pavilion)
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { length, plate, turned } from './gso-woolworth'
import { Pen, strokes, type Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const M = 63.0, HALF = 8.2, FRONT = 37.7, BACK = 34.77, REAR = 24.7
/** Wings: walls to the cornice, brick parapet, coping. Side ranges are 0.4 lower. */
const LIFT = 0.2, WING = 6.33, RANGE = 5.92, PAV = 8.17

/** SOUTHERN RAILWAY: each letter's left edge (x falls to the reader's right) and its strokes, in metres. */
function name(): Pen {
  const pen = new Pen(), H = 0.4
  const put = (x: number, f: (q: Pen) => void) => { const q = new Pen(); f(q); pen.add(q, M + HALF - x) }
  const R = (q: Pen) => { q.moveTo([0.03, 0]).lineTo([0.03, H]).lineTo([0.13, H]).quadTo([0.23, H], [0.23, 0.3], 3).quadTo([0.23, 0.2], [0.12, 0.2], 3).lineTo([0.03, 0.2]); q.moveTo([0.12, 0.2]).lineTo([0.27, 0]) }
  const A = (q: Pen) => { q.moveTo([0, 0]).lineTo([0.17, H]).lineTo([0.34, 0]); q.moveTo([0.07, 0.14]).lineTo([0.27, 0.14]) }
  const dot = (q: Pen) => q.moveTo([0, 0.17]).lineTo([0, 0.23])
  put(67.23, dot)
  put(67.0, (q) => q.moveTo([0.18, 0.37]).quadTo([0.09, 0.43], [0.04, 0.35], 3).quadTo([0, 0.26], [0.1, 0.21], 3).quadTo([0.22, 0.14], [0.18, 0.05], 3).quadTo([0.1, -0.03], [0.01, 0.04], 3))
  put(66.6, (q) => q.circle([0.2, 0.2], 0.19, 0.2, 14))
  put(65.99, (q) => q.moveTo([0.04, H]).lineTo([0.04, 0.14]).quadTo([0.05, 0], [0.2, 0], 3).quadTo([0.35, 0], [0.35, 0.14], 3).lineTo([0.35, H]))
  put(65.39, (q) => { q.moveTo([0, 0.385]).lineTo([0.32, 0.385]); q.moveTo([0.17, 0.385]).lineTo([0.17, 0]) })
  put(64.87, (q) => { q.moveTo([0.03, 0]).lineTo([0.03, H]); q.moveTo([0.29, 0]).lineTo([0.29, H]); q.moveTo([0.03, 0.22]).lineTo([0.29, 0.22]) })
  put(64.31, (q) => { q.moveTo([0.22, 0.385]).lineTo([0.04, 0.385]).lineTo([0.04, 0.015]).lineTo([0.22, 0.015]); q.moveTo([0.04, 0.21]).lineTo([0.2, 0.21]) })
  put(63.82, R)
  put(63.32, (q) => q.moveTo([0.03, 0]).lineTo([0.03, H]).lineTo([0.33, 0]).lineTo([0.33, H]))
  put(62.75, dot); put(62.55, R); put(62.1, A)
  put(61.52, (q) => q.moveTo([0, 0]).lineTo([0, H]))
  put(61.19, (q) => q.moveTo([0.03, H]).lineTo([0.03, 0.015]).lineTo([0.21, 0.015]))
  put(60.81, (q) => q.moveTo([0, H]).lineTo([0.14, 0]).lineTo([0.27, H]).lineTo([0.4, 0]).lineTo([0.53, H]))
  put(60.12, A)
  put(59.66, (q) => { q.moveTo([0, H]).lineTo([0.15, 0.19]).lineTo([0.31, H]); q.moveTo([0.15, 0.19]).lineTo([0.15, 0]) })
  put(59.15, dot)
  return pen
}

type Win = { s: number; w?: number; z0?: number; z1?: number; kind?: 'frame' | 'lintel' | 'plain'; door?: boolean }

function build(detail: boolean) {
  const low = {
    stone: finish('limestone', 0xe3d8c3), brick: finish('red-brick', 0xa9604c), window: PALETTE.window,
    white: finish('white-paint', 0xf3f0e7), roof: { ...PALETTE.roof, color: 0xb9b0a6 }, door: finish('dark-oak', 0x64483e),
    globe: finish('neon-lantern', 0xf6f1dd, 0.6),
  }
  const k = new Kit(detail ? { ...low, cut: finish('cut-stone-shadow', 0x857b6c) } : low, 'brick', detail)
  if (!detail) k.parts.cut = k.parts.door
  const P = k.parts
  const box = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const disc = (s: number, z: number, r: number, n: number): Pt[] => Array.from({ length: n }, (_, i) => [s + r * Math.cos((2 * Math.PI * (i + 0.5)) / n), z + r * Math.sin((2 * Math.PI * (i + 0.5)) / n)])
  const baluster = (w: Wall, s: number, z0: number, z1: number, d: number) => {
    const [x, y] = w.p(s, 0, d), h = z1 - z0
    turned(P.stone, [x, y], [[0.075, z0], [0.12, z0 + h * 0.3], [0.05, z1]], 4)
  }

  /** A brick wall with its sashes, stone base, cornice and parapet; `gaps` are the balustraded lengths. */
  const wall = (w: Wall, top: number, wins: Win[], gaps: [number, number][] = [], s0 = 0, s1 = w.L) => {
    const cor = top - 0.86, list = wins.map((q) => ({ w: 1.45, z0: 1.03, z1: 3.97, kind: 'lintel' as const, door: false, ...q }))
    if (detail) w.face(s0, s1, 0, cor - 0.32, list.map((q) => ({ s: q.s, w: q.w, z0: q.z0, z1: q.z1, depth: 0.22, sheet: 'window' })))
    else { w.rect('brick', s0, s1, 0, cor - 0.32); for (const q of list) w.rect('window', q.s - q.w / 2, q.s + q.w / 2, q.z0, q.z1, 0.04) }
    for (const q of list) {
      const a = q.s - q.w / 2, b = q.s + q.w / 2, h = q.z1 - q.z0
      if (q.kind === 'frame') {
        if (detail) {
          for (const [x0, x1] of [[a - 0.33, a], [b, b + 0.33]]) w.block('stone', x0, x1, 0.95, q.z1, 0, 0.07)
          w.block('stone', a - 0.33, b + 0.33, q.z1, q.z1 + 0.33, 0, 0.07, true)
          if (q.z0 > 0.95) w.rect('stone', a, b, 0.95, q.z0, 0.03)
          plate(P.stone, w, [[q.s - 0.11, q.z1], [q.s + 0.11, q.z1], [q.s + 0.18, q.z1 + 0.44], [q.s - 0.18, q.z1 + 0.44]], 0.15, 0)
        } else for (const r of [[a - 0.33, a, 0.95, q.z1 + 0.33], [b, b + 0.33, 0.95, q.z1 + 0.33], [a, b, q.z1, q.z1 + 0.33]]) w.rect('stone', r[0], r[1], r[2], r[3], 0.04)
      }
      if (q.kind === 'lintel') plate(P.stone, w, [[a, q.z1], [b, q.z1], [b + 0.28, q.z1 + 0.42], [a - 0.28, q.z1 + 0.42]], 0.05, detail ? 0 : 0.05)
      if (!detail) continue
      if (q.kind === 'lintel') { plate(P.stone, w, [[q.s - 0.1, q.z1], [q.s + 0.1, q.z1], [q.s + 0.16, q.z1 + 0.5], [q.s - 0.16, q.z1 + 0.5]], 0.11, 0); w.block('stone', a - 0.08, b + 0.08, q.z0 - 0.12, q.z0, 0, 0.08) }
      // White sashes: outer frame, middle post, two rails.
      const d = -0.17, t = 0.07
      for (const [x0, x1] of [[a, a + t], [b - t, b], [q.s - 0.08, q.s + 0.08]]) w.rect('white', x0, x1, q.z0, q.z1, d)
      for (const z of [q.z0, q.z0 + h / 3 - t / 2, q.z0 + (2 * h) / 3 - t / 2, q.z1 - t]) w.rect('white', a, b, z, z + t, d - 0.01)
      if (q.door) w.rect('white', a, b, q.z0, q.z0 + 2.15, -0.16)
    }
    // Stone base (left out at a door) and cornice.
    const cuts = list.filter((q) => q.z0 < 0.9).flatMap((q) => [q.s - q.w / 2, q.s + q.w / 2]).sort((x, y) => x - y), run = [s0, ...cuts, s1]
    for (let i = 0; i < run.length; i += 2) if (detail) { const a = run[i] - (i ? 0 : 0.07), b = run[i + 1] + (i + 2 < run.length ? 0 : 0.07); w.rect('stone', a, b, 0, 0.95, 0.07); w.level('stone', a, b, 0.95, 0, 0.07) } else w.rect('stone', run[i], run[i + 1], 0, 0.95, 0.03)
    if (detail) { w.block('stone', s0, s1, cor - 0.32, cor - 0.12, 0, 0.06, true); w.block('stone', s0, s1, cor - 0.12, cor, 0, 0.2, true) } else w.block('stone', s0, s1, cor - 0.32, cor, 0, 0.14, true)
    // Parapet with a back to it.
    const c = [s0, ...gaps.flat(), s1]
    for (let i = 0; i < c.length; i += 2) { w.rect('brick', c[i], c[i + 1], cor, top - 0.12); w.behind('brick', c[i], c[i + 1], cor - 0.5, top - 0.12, -0.35) }
    for (const [a, b] of gaps) {
      if (!detail) { w.rect('stone', a, b, cor, top - 0.12); w.behind('stone', a, b, cor - 0.5, top - 0.12, -0.35); continue }
      w.cross('brick', a, cor, top - 0.12, -0.35, 0, true); w.cross('brick', b, cor, top - 0.12, -0.35, 0, false); w.level('stone', a, b, cor, -0.35, 0); w.behind('brick', a, b, cor - 0.5, cor, -0.35)
      const n = Math.round((b - a) / 0.29); for (let i = 0; i < n; i++) baluster(w, a + ((i + 0.5) * (b - a)) / n, cor, top - 0.12, -0.17)
    }
    length(w, 'stone', s0, s1, top - 0.12, top, -0.38, 0.03)
    if (detail) { w.level('stone', s0, s1, top - 0.12, -0.38, 0.03, false) }
  }

  // ---- Wings beside the head house
  for (const e of [-1, 1]) {
    const x0 = e < 0 ? 47.09 : M + HALF, x1 = e < 0 ? M - HALF : 78.95, out = e < 0 ? x0 : x1
    const f = k.wall([x1, 34.35], [x0, 34.35]), at = (off: number) => x1 - (M + e * off)
    const gap = (a: number, b: number): [number, number] => { const q = [at(a), at(b)]; return [Math.min(...q), Math.max(...q)] }
    wall(f, WING, [{ s: at(13.42), kind: 'frame' }, { s: at(10.34), kind: 'frame' }], [gap(12.5, 14.2), gap(9.4, 11.1)].sort((a, b) => a[0] - b[0]))
    const side = e < 0 ? k.wall([out, 34.35], [out, 23.9]) : k.wall([out, 23.9], [out, 34.35]), sv = (v: number) => (e < 0 ? 34.35 - v : v - 23.9)
    const g2 = (a: number, b: number): [number, number] => { const q = [sv(a), sv(b)]; return [Math.min(...q), Math.max(...q)] }
    wall(side, WING, [e < 0 ? { s: sv(30.7), kind: 'frame', z0: 0, door: true } : { s: sv(30.7), kind: 'frame' }, { s: sv(27.0), kind: 'frame' }], [g2(29.7, 31.7), g2(26.0, 28.0)].sort((a, b) => a[0] - b[0]))
    // The end of the wing's parapet, above the lower range.
    const end = e < 0 ? k.wall([out, 23.9], [M - 6.6, 23.9]) : k.wall([M + 5.3, 23.9], [out, 23.9])
    end.rect('brick', 0, end.L, RANGE - 0.9, WING); end.behind('brick', 0, end.L, RANGE - 0.9, WING, -0.35); end.level('stone', 0, end.L, WING, -0.35, 0)
    k.lid(box(x0 + 0.3, x1 - 0.3, 24.2, 34.05), WING - 1.1, 'roof')
    // Quoins, and the plain stone block at each corner of the parapet.
    for (const [w, s, dir] of [[f, e < 0 ? f.L : 0, e < 0 ? -1 : 1], [side, e < 0 ? 0 : side.L, e < 0 ? 1 : -1], [side, e < 0 ? side.L : 0, e < 0 ? -1 : 1]] as [Wall, number, number][]) {
      const strip = (len: number, z0: number, z1: number, d: number) => { const a = Math.min(s, s + dir * len), b = Math.max(s, s + dir * len); if (detail) w.block('stone', a - (dir > 0 ? d : 0), b + (dir < 0 ? d : 0), z0, z1, 0, d); else w.rect('stone', a, b, z0, z1, d) }
      strip(0.62, WING - 0.86, WING - 0.12, 0.03)
      if (!detail) { strip(0.65, 0.95, WING - 1.18, 0.05); continue }
      for (let i = 0; i < 11; i++) strip(i % 2 ? 0.56 : 0.72, 0.95 + i * 0.382, 0.95 + i * 0.382 + 0.33, 0.05)
    }
  }

  // ---- Head house: brick box with a stone entablature carried round it, open portico in front
  const front = k.wall([M + HALF, BACK], [M - HALF, BACK]), c = HALF
  for (const e of [-1, 1]) {
    const w = e > 0 ? k.wall([M + HALF, REAR], [M + HALF, BACK]) : k.wall([M - HALF, BACK], [M - HALF, REAR])
    w.rect('brick', 0, w.L, 0, 7.6); w.rect('stone', 0, w.L, 0, 0.95, 0.04)
    const s = e > 0 ? 30.2 - REAR : BACK - 30.2
    w.rect('cut', s - 0.6, s + 0.6, 6.45, 7.05, 0.03)
    if (detail) { for (let i = 0; i < 4; i++) w.block('stone', s - 0.6, s + 0.6, 6.48 + i * 0.15, 6.53 + i * 0.15, 0.03, 0.07); plate(P.stone, w, [[s - 0.6, 7.05], [s + 0.6, 7.05], [s + 0.75, 7.3], [s - 0.75, 7.3]], 0.03) }
  }
  k.wall([M - HALF, REAR], [M + HALF, REAR]).rect('brick', 0, 2 * HALF, 5, 7.6)
  const ring: XY[] = [[M - HALF, REAR], [M + HALF, REAR], [M + HALF, FRONT], [M - HALF, FRONT]]
  k.course(ring, detail
    ? [[0, 7.6], [0, 8.05], [0.06, 8.08], [0.06, 8.16], [0, 8.18], [0, 8.6], [0.1, 8.62], [0.1, 8.78], [0.42, 8.82], [0.48, 9.0], [0, 9.06], [0, 9.5]]
    : [[0, 7.6], [0, 8.6], [0.46, 8.8], [0.46, 9.02], [0, 9.06], [0, 9.5]], 'stone')
  k.lid(ring, 9.2, 'roof')
  k.parts.stone.loft([k.inset(ring, 0.45).map(([x, y]): V3 => [x, y, 9.5]).reverse(), k.inset(ring, 0.45).map(([x, y]): V3 => [x, y, 9.2]).reverse()].reverse())
  if (detail) {
    for (const [a, b] of [[ring[2], ring[3]], [ring[1], ring[2]], [ring[3], ring[0]]] as [XY, XY][]) {
      const w = k.wall(a, b), n = Math.round(w.L / 0.42)
      for (let i = 0; i < n; i++) { const s = ((i + 0.5) * w.L) / n; w.rect('stone', s - 0.1, s + 0.1, 8.62, 8.8, 0.24); w.level('stone', s - 0.1, s + 0.1, 8.62, 0.1, 0.24, false); }
    }
  }
  // Balustrade: posts, rail and balusters on four sides, the name panel in the middle of the front.
  {
    const rail = (w: Wall, posts: [number, number][]) => {
      for (const [a, b] of posts) length(w, 'stone', a, b, 9.15, 10.5, -0.45, 0.02)
      for (let i = 0; i + 1 < posts.length; i++) {
        const a = posts[i][1], b = posts[i + 1][0]
        if (b - a > 6) continue
        w.level('stone', a, b, 9.5, -0.45, 0)
        length(w, 'stone', a, b, 10.3, 10.47, -0.42, 0); w.level('stone', a, b, 10.3, -0.42, 0, false)
        if (detail) { const n = 6; for (let j = 0; j < n; j++) baluster(w, a + ((j + 0.5) * (b - a)) / n, 9.5, 10.3, -0.21) }
        // Two plain balusters stand for six in the low model.
        else for (const t of [0.25, 0.75]) { const s = a + t * (b - a); w.rect('stone', s - 0.17, s + 0.17, 9.5, 10.3, -0.1); w.behind('stone', s - 0.17, s + 0.17, 9.5, 10.3, -0.3) }
      }
    }
    const f = k.wall(ring[2], ring[3]), b = k.wall(ring[0], ring[1])
    rail(f, [[0, 0.65], [HALF - 5.2, HALF - 5.18], [HALF + 5.18, HALF + 5.2], [f.L - 0.65, f.L]])
    length(f, 'stone', HALF - 5.2, HALF + 5.2, 9.1, 10.72, -0.5, 0.04)
    if (detail) {
      for (const [z0, z1] of [[9.8, 9.83], [10.45, 10.48]]) f.rect('cut', HALF - 4.42, HALF + 4.42, z0, z1, 0.045)
      for (const e of [-1, 1]) { plate(P.cut, f, disc(HALF + e * 4.78, 10.12, 0.15, 10), 0.045); plate(P.stone, f, disc(HALF + e * 4.78, 10.12, 0.1, 8), 0.055); f.rect('cut', HALF + e * 4.44 - 0.015, HALF + e * 4.44 + 0.015, 9.8, 10.48, 0.046) }
      strokes(P.cut, name().paths, { width: 0.05, depth: 0, flat: true, place: (u, v) => f.p(u, 9.93 + v, 0.05) })
    }
    const mids = (L: number): [number, number][] => [0, 1, 2, 3, 4].map((i) => { const s = (i * L) / 4; return i === 0 ? [0, 0.65] : i === 4 ? [L - 0.65, L] : [s - 0.4, s + 0.4] })
    for (const w of [k.wall(ring[1], ring[2]), k.wall(ring[3], ring[0]), b]) rail(w, mids(w.L))
  }
  // Portico ceiling, and six Ionic columns.
  P.stone.quad([M - HALF, FRONT, 7.6], [M + HALF, FRONT, 7.6], [M + HALF, BACK, 7.6], [M - HALF, BACK, 7.6])
  const cap = (x: number, y: number, r: number, d: number) => {
    k.box(box(x - r, x + r, y - d, y + d), 7.46, 7.6, 'stone', 'stone', true)
    if (!detail) { k.box(box(x - r, x + r, y - d, y + d), 7.12, 7.46, 'stone', 'stone', true); return }
    k.box(box(x - r + 0.12, x + r - 0.12, y - d + 0.04, y + d - 0.04), 7.24, 7.46, 'stone', 'stone', true)
    for (const e of [-1, 1]) { const w = k.wall([x + 1, y + d], [x - 1, y + d]); plate(P.stone, w, disc(1 + e * (r - 0.14), 7.22, 0.23, 10), 0.05, -2 * d, true); plate(P.cut, w, disc(1 + e * (r - 0.14), 7.22, 0.07, 6), 0.06) }
  }
  for (const e of [-1, 1]) for (const o of [7.6, 4.68, 1.7]) {
    const x = M + e * o, y = 37.0
    k.box(box(x - 0.68, x + 0.68, y - 0.68, y + 0.68), 0, 0.38, 'stone')
    turned(P.stone, [x, y], detail ? [[0.64, 0.38], [0.66, 0.52], [0.56, 0.6], [0.6, 0.72], [0.54, 0.82], [0.54, 2.8], [0.45, 7.12]] : [[0.62, 0.38], [0.54, 0.8], [0.45, 7.14]], detail ? 12 : 8)
    cap(x, y, 0.68, 0.5)
  }
  // Back wall of the portico: pilasters, framed windows and medallions either side of a splayed stone recess.
  for (const e of [-1, 1]) {
    const s = (o: number) => c - e * o, ab = (p: number, q: number): [number, number] => [Math.min(s(p), s(q)), Math.max(s(p), s(q))]
    const [a, b] = ab(4.4, HALF)
    if (detail) front.face(a, b, 0, 7.6, [{ s: s(6.36), w: 1.45, z0: 1.05, z1: 4.0, depth: 0.22, sheet: 'window' }])
    else { front.rect('brick', a, b, 0, 7.6); front.rect('window', s(6.36) - 0.72, s(6.36) + 0.72, 1.05, 4.0, 0.04) }
    front.rect('stone', a, b, 0, 0.95, 0.05); front.rect('stone', a, b, 5.05, 5.35, 0.06)
    for (const [p, q, z0, z1] of [[5.3, 5.64, 0.95, 4.33], [7.08, 7.42, 0.95, 4.33], [5.64, 7.08, 4.0, 4.33], [5.64, 7.08, 0.95, 1.05]]) front.rect('stone', ...ab(p, q), z0, z1, 0.05)
    plate(P.stone, front, disc(s(6.36), 6.42, 0.64, detail ? 16 : 8), 0.06, detail ? 0 : 0.06)
    if (detail) {
      plate(P.stone, front, [[s(6.36) - 0.11, 4.0], [s(6.36) + 0.11, 4.0], [s(6.36) + 0.18, 4.46], [s(6.36) - 0.18, 4.46]], 0.14, 0)
      for (const q of [-0.72, -0.08, 0.65]) front.rect('white', s(6.36) + q, s(6.36) + q + (q === -0.08 ? 0.16 : 0.07), 1.05, 4.0, -0.17)
      for (const z of [1.05, 2.0, 2.98, 3.93]) front.rect('white', s(6.36) - 0.72, s(6.36) + 0.72, z, z + 0.07, -0.18)
    }
    for (const o of [7.8, 4.82]) { front.block('stone', s(o) - 0.38, s(o) + 0.38, 0, 7.2, 0, 0.16); front.block('stone', s(o) - 0.5, s(o) + 0.5, 7.12, 7.6, 0, 0.26, true); if (detail) { front.block('stone', s(o) - 0.46, s(o) + 0.46, 0, 0.6, 0.16, 0.26); for (const g of [-1, 1]) plate(P.stone, front, disc(s(o) + g * 0.44, 7.22, 0.2, 8), 0.3, 0.1) } }
    // Splayed side of the recess with its small shop door.
    const near: XY = [M + e * 4.4, BACK], far: XY = [M + e * 3.15, 32.4], sp = e > 0 ? k.wall(near, far) : k.wall(far, near)
    sp.rect('stone', 0, sp.L, 0, 7.6)
    const m = sp.L / 2
    sp.rect('white', m - 0.72, m + 0.72, 0.15, 2.85, 0.03); sp.rect('window', m - 0.58, m + 0.58, 0.75, 2.05, 0.05)
    if (detail) { sp.rect('window', m - 0.58, m + 0.58, 2.15, 2.68, 0.05); for (let i = 0; i < 6; i++) sp.block('white', m - 0.7 + i * 0.25, m - 0.55 + i * 0.25, 2.85, 2.98, 0, 0.05); sp.block('stone', 0, sp.L, 5.05, 5.3, 0, 0.07, true) }
    turned(P.globe, [M + e * 6.3, 36.0], detail ? [[0.1, 6.95], [0.24, 7.05], [0.3, 7.25], [0.24, 7.45], [0.1, 7.55]] : [[0.12, 6.95], [0.3, 7.25], [0.12, 7.55]], detail ? 10 : 6)
    P.globe.cap(Array.from({ length: 6 }, (_, i): V3 => [M + e * 6.3 + 0.11 * Math.cos((i * Math.PI) / 3), 36.0 + 0.11 * Math.sin((i * Math.PI) / 3), 6.95]), false)
  }
  P.stone.quad([M - 4.4, BACK, 7.6], [M + 4.4, BACK, 7.6], [M + 3.15, 32.4, 7.6], [M - 3.15, 32.4, 7.6])
  {
    // The great arch: stone wall, moulded ring, glazing 0.5 back in white bars, dark doors.
    const w = k.wall([M + 3.15, 32.4], [M - 3.15, 32.4]), m = 3.15, r = 2.33, z = 5.24, n = detail ? 14 : 8, D = -0.5
    const arc = (q: number, i: number): Pt => [m - q * Math.cos((i * Math.PI) / n), z + q * Math.sin((i * Math.PI) / n)]
    w.rect('stone', 0, m - r, 0, z); w.rect('stone', m + r, w.L, 0, z)
    for (let i = 0; i < n; i++) {
      const a = arc(r, i), b = arc(r, i + 1), edge = (q: Pt, j: number): Pt => (j === 0 ? [0, z] : j === n ? [w.L, z] : [q[0], 7.6])
      plate(P.stone, w, i === 0 ? [a, b, [b[0], 7.6], [0, 7.6], [0, z]] : i === n - 1 ? [a, b, [w.L, z], [w.L, 7.6], [a[0], 7.6]] : [a, b, edge(b, i + 1), edge(a, i)], 0)
      P.stone.quad(w.p(...a, D), w.p(...b, D), w.p(...b, 0), w.p(...a, 0))
      const o0 = arc(r + 0.5, i), o1 = arc(r + 0.5, i + 1)
      plate(P.stone, w, [a, b, o1, o0], 0.08)
      if (detail) {
        P.stone.quad(w.p(...o0, 0.08), w.p(...o1, 0.08), w.p(...o1, 0), w.p(...o0, 0))
        // The shadow line that sets the moulding off from the wall.
        plate(P.cut, w, [o0, o1, arc(r + 0.55, i + 1), arc(r + 0.55, i)], 0.01)
      }
    }
    w.cross('stone', m - r, 0, z, D, 0, true); w.cross('stone', m + r, 0, z, D, 0, false)
    plate(P.window, w, [[m - r, 0], [m + r, 0], ...Array.from({ length: n + 1 }, (_, i) => arc(r, n - i))], D)
    w.rect('door', m - r, m + r, 0, 2.15, D + 0.05); w.rect('white', m - r, m + r, 2.58, 2.85, D + 0.05)
    const y = (x: number) => z + Math.sqrt(r * r - x * x)
    if (detail) {
      w.rect('white', m - r, m + r, 2.12, 2.22, D + 0.07)
      for (const x of [-r + 0.05, -0.78, 0.78, r - 0.05]) w.rect('white', m + x - 0.05, m + x + 0.05, 0, Math.abs(x) > 2 ? z : y(0.83), D + 0.08)
      for (const x of [-1.56, 0, 1.56]) { w.rect('white', m + x - 0.02, m + x + 0.02, 2.85, y(Math.abs(x) + 0.02), D + 0.04); w.rect('stone', m + x - 0.015, m + x + 0.015, 0, 2.12, D + 0.07); for (const g of [-0.38, 0.38]) w.rect('window', m + x + g - 0.17, m + x + g + 0.17, 0.75, 1.85, D + 0.07) }
      for (let v = 3.45; v < 7.3; v += 0.6) { const h = v < z ? r : Math.sqrt(r * r - (v - z + 0.03) ** 2); w.rect('white', m - h, m + h, v - 0.018, v + 0.018, D + 0.03) }
      turned(P.globe, [M + 0.1, 33.6], [[0.09, 5.1], [0.22, 5.2], [0.27, 5.38], [0.22, 5.56], [0.09, 5.66]], 10)
      k.box(box(M + 0.08, M + 0.12, 33.58, 33.62), 5.66, 7.6, 'door')
    } else for (const x of [-0.78, 0.78]) w.rect('white', m + x - 0.06, m + x + 0.06, 0, y(0.84), D + 0.08)
  }

  // ---- Hall behind the head house, over the flat side ranges
  {
    const x0 = 56.4, x1 = 68.3, y0 = -1.2, h: XY[] = box(x0, x1, y0, REAR)
    const L = h.map(([x, y]): V3 => [x, y, 5]), T = h.map(([x, y]): V3 => [x, y, 9.0])
    P.brick.loft([L, T]); k.roof(h, 9.0, 8.55, 0.4, 'roof', 0.12, 'stone')
    for (const w of [k.wall([x0, REAR], [x0, y0]), k.wall([x1, y0], [x1, REAR])]) for (const [i, r] of [[0, 0.95], [1, 1.45], [2, 1.45], [3, 0.95]]) {
      const s = 4.2 + i * 5.8, n = detail ? 10 : 6, half = (q: number): Pt[] => Array.from({ length: n + 1 }, (_, j) => [s + q * Math.cos((j * Math.PI) / n), 6.6 + q * Math.sin((j * Math.PI) / n)])
      if (detail) plate(P.stone, w, half(r + 0.16), 0.05, 0)
      plate(P.window, w, half(r), 0.07)
      if (detail) for (const q of [-0.5, 0, 0.5]) w.rect('white', s + q * r - 0.03, s + q * r + 0.03, 6.6, 6.6 + r * Math.sqrt(1 - q * q) - 0.02, 0.08)
    }
    if (detail) P.roof.tri([x0 + 1, y0 + 1, 8.56], [x1 - 1, y0 + 1, 8.56], [M - 0.6, y0 + 1, 8.95])
    if (detail) { P.roof.quad([M - 0.6, y0 + 1, 8.95], [x1 - 1, y0 + 1, 8.56], [x1 - 1, REAR - 0.8, 8.56], [M - 0.6, REAR - 3.5, 8.95]); P.roof.quad([x0 + 1, y0 + 1, 8.56], [M - 0.6, y0 + 1, 8.95], [M - 0.6, REAR - 3.5, 8.95], [x0 + 1, REAR - 0.8, 8.56]); P.roof.tri([x1 - 1, REAR - 0.8, 8.56], [x0 + 1, REAR - 0.8, 8.56], [M - 0.6, REAR - 3.5, 8.95]) }
  }

  // ---- Side ranges
  const west: XY[] = [[47.1, 23.9], [47.1, 21.12], [44.91, 21.16], [41.26, 17.85], [41.3, 15.75], [24.08, 15.75], [24.08, 3.95], [43.6, 3.6], [43.55, 0.6]]
  const eave = (w: Wall, wins: Win[], gaps: [number, number][] = []) => wall(w, RANGE, wins, gaps)
  eave(k.wall(west[0], west[1]), [{ s: 1.4, w: 1.9 }])
  eave(k.wall(west[1], west[2]), [])
  eave(k.wall(west[2], west[3]), [])
  eave(k.wall(west[3], west[4]), [])
  eave(k.wall(west[4], west[5]), [39.4, 36.45, 33.45, 30.4, 26.5].map((x): Win => ({ s: 41.3 - x, kind: x < 27 ? 'frame' : 'lintel' })), [[13.9, 15.7]])
  eave(k.wall(west[5], west[6]), []); eave(k.wall(west[6], west[7]), []); eave(k.wall(west[7], west[8]), [])
  k.lid([...west, [56.4, 0.6], [56.4, 23.9]], RANGE - 0.9, 'roof')
  {
    const e = k.wall([78.95, 0.92], [78.95, 23.9])
    eave(e, [4.3, 7.35, 10.4, 13.45, 16.5, 19.55, 22.3].map((v) => ({ s: v - 0.92 })))
    k.lid(box(68.3, 78.65, 0.9, 24), RANGE - 0.9, 'roof')
  }

  // ---- Concourse and south-east pavilion
  const N: XY[] = [[88.2, -6.9], [86.35, -1.56], [82.24, 0.85], [78.95, 0.92], [43.5, 0.6], [41.34, 0.4], [41.5, -9.1], [31, -11.4], [23.9, -12.5], [17.2, -13.85], [-7.16, -13.9], [-7.3, -29.1]]
  const S: XY[] = [[-7.3, -29.1], [-0.4, -28.8], [12, -27.4], [24.45, -25.3], [41, -22.3], [56.5, -18.2], [71, -13], [88.2, -6.9]]
  const plan = [...N, ...S.slice(1, -1)], tall = plan.map((p, i) => k.wall(p, plan[(i + 1) % plan.length]))
  const high = (w: Wall, wins: Win[] = [], base = 0) => {
    const list = wins.map((q) => ({ w: 1.2, z0: 5.05, z1: 6.55, ...q }))
    if (detail) w.face(0, w.L, base, 7.02, list.map((q) => ({ s: q.s, w: q.w, z0: q.z0, z1: q.z1, depth: 0.15, sheet: 'window' }))); else { w.rect('brick', 0, w.L, base, 7.02); for (const q of list) w.rect('window', q.s - q.w / 2, q.s + q.w / 2, q.z0, q.z1, 0.04) }
    if (detail) for (const q of list) { w.rect('white', q.s - 0.04, q.s + 0.04, q.z0, q.z1, -0.1); w.rect('white', q.s - q.w / 2, q.s + q.w / 2, (q.z0 + q.z1) / 2 - 0.04, (q.z0 + q.z1) / 2 + 0.04, -0.1); w.rect('stone', q.s - q.w / 2 - 0.06, q.s + q.w / 2 + 0.06, q.z0 - 0.12, q.z0, 0.03) }
    w.block('stone', 0, w.L, 7.02, 7.45, 0, detail ? 0.14 : 0.1, true); w.rect('brick', 0, w.L, 7.45, PAV - 0.1); length(w, 'stone', 0, w.L, PAV - 0.12, PAV, -0.38, 0.04); w.behind('brick', 0, w.L, 7.2, PAV - 0.12, -0.38)
  }
  tall.forEach((w, i) => {
    if (i === 0) high(w, [{ s: w.L - 1.6, w: 0.8 }, { s: w.L - 3.6 }])
    else if (i === 1) high(w, [{ s: 1.35 }, { s: 3.35 }])
    else if (i === 2) high(w, [{ s: 1.6 }, { s: 1.6, z0: 1.1, z1: 2.7, w: 1.9 }])
    else if (i === 3) high(w, [], RANGE - 1)
    else if (i >= 11) {
      // Track side: doors of the waiting room and windows, over the bus yard's own level (3.3 m).
      const wins: Win[] = [], put = (x: number, q: Omit<Win, 's'>) => { const s = (x - w.a[0]) / w.u[0]; if (s > 1.4 && s < w.L - 1.4) wins.push({ s, ...q }) }
      for (const x of [29, 34, 38.5, 43]) { put(x, { w: 2.4, z0: 3.35, z1: 6.1 }); if (detail) put(x, { w: 2.1, z0: 6.84, z1: 7.02 }) }
      for (const x of [52, 55, 58.2, 61.3, 64.4]) put(x, { w: 1.1, z0: 4.2, z1: 6.0 })
      high(w, wins)
    } else high(w)
    if (i < 3) { if (detail) w.block('stone', 0, w.L, 4.42, 4.68, 0, 0.1, true); else w.rect('stone', 0, w.L, 4.42, 4.68, 0.05); w.rect('stone', 0, w.L, 0, 0.6, 0.05) }
  })
  k.lid(plan, 7.4, 'white')
  // Flat canopy along the track side, on the outline's own curve.
  {
    const edge: XY[] = [[-7.06, -33.43], [9.75, -31.63], [25.26, -29.93], [41.46, -26.6], [56.49, -22.19], [71.09, -16.95], [88.91, -9.17]], inner: XY[] = [S[0], [10, -27.7], [25, -25.25], S[4], S[5], S[6], S[7]]
    for (let i = 0; i + 1 < edge.length; i++) {
      const [a, b, q, p] = [edge[i], edge[i + 1], inner[i + 1], inner[i]], at = (r: XY, z: number): V3 => [r[0], r[1], z]
      P.white.quad(at(a, 6.8), at(b, 6.8), at(q, 6.8), at(p, 6.8)); P.white.quad(at(p, 6.45), at(q, 6.45), at(b, 6.45), at(a, 6.45)); P.white.quad(at(a, 6.45), at(b, 6.45), at(b, 6.8), at(a, 6.8))
    }
    const f = edge.at(-1)!, g = inner.at(-1)!; P.white.quad([...f, 6.45], [...g, 6.45], [...g, 6.8], [...f, 6.8])
  }
  // Ledges north of the concourse and of the west range.
  const ledge = (r: XY[], z: number) => { const at = (h: number) => r.map(([x, y]): V3 => [x, y, h]); P.white.loft([at(z - 0.35), at(z)]); k.lid(r, z, 'white'); P.white.cap(at(z - 0.35), false) }
  ledge([[-2, -13.9], [17.2, -13.85], [17.1, -12.7], [-2, -12.75]], 7.0)
  ledge([[17.2, -13.85], [31, -11.4], [41.5, -9.1], [41.2, -7.9], [30.8, -10.2], [17.1, -12.7]], 7.0)

  // The two side entrances: a rusticated arch under a canopy hung on rods, on each splayed corner.
  for (const [w, r, mid] of [[tall[1], [[86.35, -1.56], [87.98, 0.78], [84.18, 3.3], [82.24, 0.85]], 2.38], [k.wall(west[2], west[3]), [[44.91, 21.16], [42.66, 23.41], [39.12, 20.17], [41.26, 17.85]], 2.46]] as [Wall, XY[], number][]) {
    const q = area(r) < 0 ? [...r].reverse() : r
    const lo = q.map(([x, y]): V3 => [x, y, 2.5]), hi = q.map(([x, y]): V3 => [x, y, 2.9])
    P.white.loft([lo, hi]); P.white.cap(hi, true); P.white.cap(lo, false)
    {
      const n = detail ? 8 : 4, arc = (rx: number, rz: number): Pt[] => Array.from({ length: n + 1 }, (_, i) => [mid + rx * Math.cos((i * Math.PI) / n), 3.0 + rz * Math.sin((i * Math.PI) / n)])
      plate(P.stone, w, [[mid - 1.9, 0], [mid + 1.9, 0], [mid + 1.9, 3.4], [mid + 1.5, 4.42], [mid - 1.5, 4.42], [mid - 1.9, 3.4]], 0.08, detail ? 0 : 0.08)
      plate(P.window, w, [[mid - 1.35, 0.05], [mid + 1.35, 0.05], ...arc(1.35, 0.85)], 0.1)
      if (detail) { plate(P.stone, w, [[mid - 0.13, 3.8], [mid + 0.13, 3.8], [mid + 0.2, 4.5], [mid - 0.2, 4.5]], 0.25, 0); for (const x of [-0.45, 0.45]) w.rect('white', mid + x - 0.05, mid + x + 0.05, 0.05, 3.75, 0.12) }
    }
    if (detail) for (const s of [mid - 1.75, mid + 1.75]) {
      // Hanger rods as thin ribbons, seen from both sides.
      const a = w.p(s, 4.05, 0.06), b = w.p(s, 2.95, 2.5), up = 0.04
      P.white.quad([a[0], a[1], a[2] - up], [b[0], b[1], b[2] - up], [b[0], b[1], b[2] + up], [a[0], a[1], a[2] + up]); P.white.quad([a[0], a[1], a[2] + up], [b[0], b[1], b[2] + up], [b[0], b[1], b[2] - up], [a[0], a[1], a[2] - up])
    }
  }

  // ---- West range, plain, and the brick stack
  const plain = (r: XY[], z: number) => { const at = (h: number) => r.map(([x, y]): V3 => [x, y, h]); P.brick.loft([at(0), at(z - 0.3)]); P.stone.loft([at(z - 0.3), at(z - 0.12)]); k.roof(r, z, z - 0.5, 0.35, 'roof', 0.12, 'stone') }
  plain(box(-34.3, -7.3, -33.4, -25.8), 7.6)
  plain([[-69, -33.6], [-34.3, -33.4], [-34.2, -13.4], [-69, -13.4]], 8.1)
  plain(box(-87.4, -69, -29.2, -14.3), 12.5)
  plain([[-86.9, -37.8], [-46.75, -37.8], [-46.7, -33.6], [-69, -33.6], [-69, -29.2], [-86.9, -29.2]], 7.3)
  ledge([[-69, -13.4], [-34.2, -13.4], [-34.2, -12.3], [-69, -12.3]], 7.4)
  turned(P.brick, [-6.3, -15.0], [[1.3, 0], [1.02, 20.3]], detail ? 12 : 8)
  turned(P.stone, [-6.3, -15.0], [[1.02, 20.3], [1.16, 20.45], [1.16, 20.85], [0.9, 21]], detail ? 12 : 8, true)

  if (detail) {
    // Roof plant and ducts from the orthophotos.
    const unit = (x0: number, x1: number, y0: number, y1: number, z: number, h: number) => k.box(box(x0, x1, y0, y1), z, z + h, 'white')
    unit(-54.5, -48, -23.2, -20.6, 7.6, 1.5); unit(-66.8, -65.2, -22.9, -16.4, 7.6, 1.3); unit(-77.6, -75.6, -25, -17.6, 12, 1.4); unit(-62.6, -59, -23.6, -21.4, 7.6, 0.6); unit(-45.5, -42, -24.4, -22, 7.6, 0.6)
    unit(48.2, 49.6, 3.5, 32.5, 5.05, 0.45); unit(43.8, 53.2, 16.8, 18.6, 5.05, 0.45); unit(74, 75.2, 1.6, 24, 5.05, 0.6); unit(41.9, 43.4, 5.5, 12, 5.05, 1.2)
  }
  // Up from the lowest ground to the pavement; whatever stands on the ground reaches down to it.
  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0) p.pos[i] += LIFT
  return k
}
const area = (r: XY[]) => r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1] }, 0)

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('gso-depot', `gso-depot${detail ? '.detail' : ''}.glb`, 0, 0)
}
