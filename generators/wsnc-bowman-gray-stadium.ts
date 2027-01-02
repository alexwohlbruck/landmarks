/**
 * Bowman Gray Stadium, 1250 South Martin Luther King Jr Drive,
 * Winston-Salem, NC (WPA, 1937-38).
 *
 * A concrete horseshoe laid on a hillside round a flat quarter-mile race
 * track with a football field inside it. The open north end is closed by the
 * field house of 2007, with its red and slate roofs and the scoreboard under
 * the arched BOWMAN GRAY STADIUM sign; the press box of about 2000 stands in
 * the west stand. Track, field and grass are the map's.
 *
 * State shown: the winter of 2025-26, from the newest state aerial (the 2026
 * Clash is painted on the field): white SAFER barrier with red panels and
 * the catch fence of January 2025. The scoreboard is the one of 2007, which
 * the photos show; a new video board was announced in December 2025 and no
 * open photo shows it.
 *
 * Frame: origin at the anchor inside the track, x east, y north (bearing 0),
 * z up, metres. z = 0 is the ground at the field house, the lowest under the
 * model; the track is at 0.4 to 0.6. The bowl is open to the north at that
 * level and already in the map's terrain, so elevation is 0. The street side
 * of the stand is 9.2 up, so the back walls sink into the hill.
 *
 * The map's terrain has the bank beside the north-east barrier up to 0.5 m
 * over the barrier's top along about 10 m2, a slope from before the barrier
 * was rebuilt in 2025; the model keeps the height in the photos.
 *
 * Sources
 * - OpenStreetMap (ODbL): way/914501103 the stand, way/936656673 the field
 *   house, way/297353436 the grounds, way/914237156 the track.
 * - USGS 3DEP lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017), 0.5 m
 *   grid. Measured: stand from 2.3 to 9.1, its back parapet 10.5, front wall
 *   2.6; press box 17.65, its roof shelter 19.65; east deck 15.2; field house
 *   eaves 8.3, red roofs 11.1, slate roof 10.25, ridge 12.65, vaults 11.75
 *   and 12.45, balcony 4.35, scoreboard about 14; three masts, 34.3.
 * - NC OneMap orthophoto (latest), "NC OneMap terms: free and unrestricted
 *   use", https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer:
 *   aisles, benches, barrier line, roofs, press box plan, the masts.
 * - Wikipedia, "Bowman Gray Stadium": dates and the works of 2007 and 2025.
 * - Photos, all on Wikimedia Commons (https://commons.wikimedia.org/wiki/):
 *   west stand, press box and masts, File:BowmanGray1.jpg, Greenstrat, public domain (2008)
 *   field house and sign, File:BowmanGray2.jpg, Greenstrat, public domain (2008)
 *   field house from the west stand, File:Bowman_Gray_Stadium.jpg, Mike Kalasnik, CC BY-SA 2.0 (2011)
 *   the same, File:Bowman_Gray_Turn_4.jpg, Mike Kalasnik, CC BY-SA 2.0 (2012)
 *   field house from the north-east, File:Bowman_Gray_Stadium_Pre-Race_Pit_Area_(14353768672).jpg,
 *     Trailers of the East Coast, CC BY 2.0 (2014)
 *   press box, File:Bowman_Gray_Stadium_Pre-Race_Pit_Area_(14355349555).jpg,
 *     Trailers of the East Coast, CC BY 2.0 (2014)
 *   catch fence, File:LarsonBowmanGray2025.png, Bandit5568, CC BY-SA 4.0 (2025)
 *
 * Estimated, from the photos: window sizes, the scoreboard's height, the
 * barrier (1.1 m) and fence (4 m), the field house's west windows (photos
 * show only two, at a slant); the north-west mast's height is taken from
 * the other three, its place from its shadow in the aerial.
 * Doubts: no photo shows the east half of the field house's track side above
 * the ground, left plain, nor the back of the press box or the deck in the
 * east stand. Sponsor panels on the scoreboard are left blank. The concession
 * buildings behind the stand are the map's.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { box, cylinder } from './dc-nationals-park'
import { Pen, strokes } from './lettering'
import { block, endWall, mast, panel, prism, quad, railing, rake, wall, writeLod, type Pair, type XY } from './clt-stadium-kit'

// The stand's front and back lines, from way/914501103, both from the north-west end round the south.
const FRONT: XY[] = [[-57.3, 50.2], [-54.3, 40], [-54.8, 32.7], [-54.6, 22.2], [-53.6, 11.7], [-51.7, 1.7], [-49, -8.2], [-46.6, -14.9], [-43.6, -22.2], [-39.8, -29.6], [-35.7, -37], [-31.1, -44], [-26.3, -50.2], [-21.9, -54.6], [-17.6, -58], [-12.2, -61.1], [-6.8, -63.3], [-1.2, -64.7], [3.8, -65.1], [9.4, -65], [14.3, -64.1], [20.3, -62.3], [25.7, -59.7], [31.4, -55.8], [36.4, -50.8], [40.7, -45.1], [43.1, -39.6], [45.1, -33.4], [46.2, -26], [46.8, -20.2], [47.3, -12.8], [47.1, -7.1], [46.8, -0.1], [46.1, 5.4], [45.3, 11.1], [44.1, 17.3], [40.9, 28.6], [38.2, 36.1], [35.9, 41.5], [32.8, 47.8], [28.5, 55.5], [24.3, 61.6], [21.6, 71.7]]
const BACK: XY[] = [[-72.6, 52.6], [-73.4, 45.4], [-74, 36.2], [-74.2, 27.5], [-73.8, 18.8], [-72.7, 8.8], [-70.5, -2.8], [-67.4, -14.2], [-65.8, -19.4], [-62.9, -26.1], [-59.2, -34.4], [-55.4, -41.5], [-51.4, -48.5], [-44.7, -58.2], [-39.4, -64.6], [-32.7, -71.1], [-26.5, -75.5], [-19.2, -79.4], [-11.4, -82.1], [-3.6, -83.8], [4.5, -84.6], [13.2, -84.1], [20.2, -82.6], [27.8, -80.3], [35.5, -76.6], [42.1, -72], [46.6, -67.9], [52, -62], [56.4, -55.9], [60.1, -48.7], [63, -41], [64.6, -33], [65.7, -23.6], [66.4, -15.8], [66.6, -9.3], [66, 0.5], [65.3, 8.7], [63.4, 20.7], [59.7, 33.4], [56.4, 42.5], [52.3, 51.8], [48, 60.2], [43.6, 67.6], [37.8, 76], [33.4, 81.6]]
// The barrier's line in the aerial: the horseshoe, then the arc in front of the field house.
const px = (p: XY): XY => [(p[0] - 900) * 0.15556, (900 - p[1]) * 0.15556]
const WALL_A: XY[] = ([[490, 345], [500, 430], [520, 520], [548, 640], [575, 740], [605, 890]] as XY[]).map(px)
const WALL_B: XY[] = ([[598, 905], [640, 1010], [680, 1110], [735, 1200], [800, 1262], [880, 1298], [960, 1303], [1040, 1290], [1110, 1245], [1160, 1180], [1187, 1100], [1195, 1010], [1185, 920], [1160, 790], [1120, 680], [1080, 560], [1045, 450], [1010, 330], [975, 270], [935, 240]] as XY[]).map(px)
const WALL_C: XY[] = ([[930, 175], [850, 183], [760, 190], [690, 210], [630, 245], [580, 290], [535, 345]] as XY[]).map(px)

const ZF = 2.3, ZB = 9.1

/** Points every `step` metres along a line, ends included. */
function sample(line: XY[], n: number): XY[] {
  const d = [0]
  for (let i = 1; i < line.length; i++) d.push(d[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]))
  return Array.from({ length: n + 1 }, (_, k) => {
    const t = d[d.length - 1] * k / n
    let i = 1
    while (i < d.length - 1 && d[i] < t) i++
    const u = (t - d[i - 1]) / (d[i] - d[i - 1])
    return [line[i - 1][0] + (line[i][0] - line[i - 1][0]) * u, line[i - 1][1] + (line[i][1] - line[i - 1][1]) * u]
  })
}
const length = (line: XY[]) => line.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - line[i][0], p[1] - line[i][1]), 0)

/** The stand's sections: each front point with the back point square across from it. */
function sections(n: number): Pair[] {
  const f = sample(FRONT, n), out: Pair[] = []
  for (let i = 0; i <= n; i++) {
    if (i === 0) { out.push({ f: f[0], b: BACK[0] }); continue }
    if (i === n) { out.push({ f: f[n], b: BACK[BACK.length - 1] }); continue }
    const a = f[Math.max(0, i - 2)], b = f[Math.min(n, i + 2)], t: XY = [b[0] - a[0], b[1] - a[1]], d: XY = [t[1], -t[0]]
    let best = Infinity, hit: XY = BACK[0]
    for (let k = 1; k < BACK.length; k++) {
      const p = BACK[k - 1], q = BACK[k], e: XY = [q[0] - p[0], q[1] - p[1]], den = d[0] * e[1] - d[1] * e[0]
      const w: XY = [p[0] - f[i][0], p[1] - f[i][1]], s = (w[0] * e[1] - w[1] * e[0]) / den, u = (w[0] * d[1] - w[1] * d[0]) / den
      if (s > 0 && u >= 0 && u <= 1 && s < best) { best = s; hit = [p[0] + e[0] * u, p[1] + e[1] * u] }
    }
    out.push({ f: f[i], b: hit })
  }
  return out
}

/** Adds a part built in a turned frame (centre, bearing) to a part in the model's frame. */
function put(src: Part, dst: Part, c: XY, bearing: number) {
  const b = bearing * Math.PI / 180, C = Math.cos(b), S = Math.sin(b)
  for (let i = 0; i < src.pos.length; i += 3) {
    const [u, h, w] = src.pos.slice(i, i + 3), v = -w, [nu, nh, nw] = src.nrm.slice(i, i + 3), nv = -nw
    dst.pos.push(c[0] + u * C + v * S, h, -(c[1] - u * S + v * C))
    dst.nrm.push(nu * C + nv * S, nh, -(-nu * S + nv * C))
  }
  dst.uv.push(...src.uv)
}

/** Condensed bold capitals, cap height 1: centre-lines and advance width. */
const GLYPHS: Record<string, [number, (p: Pen) => void]> = {
  B: [0.66, (p) => { p.moveTo([0.1, 0.1]).lineTo([0.1, 0.9]).lineTo([0.32, 0.9]).cubicTo([0.52, 0.9], [0.52, 0.53], [0.32, 0.53], 4).lineTo([0.1, 0.53]); p.moveTo([0.32, 0.53]).cubicTo([0.6, 0.53], [0.6, 0.1], [0.32, 0.1], 5).lineTo([0.1, 0.1]) }],
  O: [0.76, (p) => { p.circle([0.36, 0.5], 0.27, 0.41, 12) }],
  W: [0.92, (p) => { p.moveTo([0.06, 0.95]).lineTo([0.24, 0.1]).lineTo([0.44, 0.85]).lineTo([0.64, 0.1]).lineTo([0.82, 0.95]) }],
  M: [0.84, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 0.9]).lineTo([0.38, 0.2]).lineTo([0.66, 0.9]).lineTo([0.66, 0]) }],
  A: [0.74, (p) => { p.moveTo([0.04, 0]).lineTo([0.34, 0.92]).lineTo([0.64, 0]); p.moveTo([0.14, 0.27]).lineTo([0.54, 0.27]) }],
  N: [0.74, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 0.92]).lineTo([0.56, 0.08]).lineTo([0.56, 1]) }],
  G: [0.76, (p) => { p.moveTo([0.6, 0.72]).cubicTo([0.52, 1], [0.09, 1], [0.09, 0.5], 5).cubicTo([0.09, 0], [0.52, 0], [0.6, 0.2], 5).lineTo([0.6, 0.46]).lineTo([0.38, 0.46]) }],
  R: [0.7, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 0.9]).lineTo([0.34, 0.9]).cubicTo([0.6, 0.9], [0.6, 0.46], [0.34, 0.46], 5).lineTo([0.1, 0.46]); p.moveTo([0.34, 0.46]).lineTo([0.58, 0]) }],
  Y: [0.7, (p) => { p.moveTo([0.03, 1]).lineTo([0.32, 0.45]).lineTo([0.61, 1]); p.moveTo([0.32, 0.45]).lineTo([0.32, 0]) }],
  S: [0.66, (p) => { p.moveTo([0.52, 0.74]).cubicTo([0.46, 1], [0.08, 0.97], [0.1, 0.72], 4).cubicTo([0.12, 0.48], [0.54, 0.54], [0.54, 0.28], 4).cubicTo([0.54, 0.02], [0.1, 0], [0.07, 0.27], 4) }],
  T: [0.64, (p) => { p.moveTo([0.02, 0.9]).lineTo([0.58, 0.9]); p.moveTo([0.3, 0.9]).lineTo([0.3, 0]) }],
  D: [0.72, (p) => { p.moveTo([0.1, 0.1]).lineTo([0.1, 0.9]).lineTo([0.28, 0.9]).cubicTo([0.62, 0.9], [0.62, 0.1], [0.28, 0.1], 6).lineTo([0.1, 0.1]) }],
  I: [0.3, (p) => { p.moveTo([0.12, 0]).lineTo([0.12, 1]) }],
  U: [0.74, (p) => { p.moveTo([0.1, 1]).lineTo([0.1, 0.34]).cubicTo([0.1, 0], [0.58, 0], [0.58, 0.34], 6).lineTo([0.58, 1]) }],
}
/** Each letter of a word with its place along the line, in cap heights; `big` scales initials. */
function word(text: string, small = 1) {
  let x = 0
  const out: { ch: string; x: number; w: number; k: number }[] = []
  for (const [i, ch] of [...text].entries()) {
    if (ch === ' ') { x += 0.42; continue }
    const k = i === 0 || text[i - 1] === ' ' ? 1 : small, w = GLYPHS[ch][0] * k
    out.push({ ch, x, w, k }); x += w
  }
  return { letters: out, width: x }
}

function build(detail: boolean) {
  const stone = new Part(), conc = new Part(), red = new Part(), slate = new Part(), win = new Part(), neon = new Part()

  // ---- The horseshoe ----
  const n = detail ? 52 : 28, secs = sections(n), rows = detail ? 19 : 0
  // Aisles and the front of each step are concrete, the benches pale.
  rake(secs, ZF, () => ZB, () => stone, rows, conc, (i) => i > 0 && i < n && (!detail || i % 2 === 0), detail ? 1.1 : 1.5, () => conc)
  const f = secs.map((s) => s.f), b = secs.map((s) => s.b)
  const off = (line: XY[], d: number): XY[] => line.map((p, i) => {
    const q = line[Math.max(0, i - 1)], r = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(r[0] - q[0], r[1] - q[1])
    return [p[0] + (r[1] - q[1]) / l * d, p[1] - (r[0] - q[0]) / l * d]
  })
  /** A wall of some thickness along a line, `d` metres deep toward the outside of the bowl. */
  const solid = (line: XY[], d: number, z0: number, z1: number, inner: number, part: Part) => {
    const o = off(line, d)
    wall(part, line, inner, () => z1, -1)
    wall(part, o, z0, () => z1, 1)
    for (let i = 0; i < line.length - 1; i++) quad(part, [[...line[i], z1], [...line[i + 1], z1], [...o[i + 1], z1], [...o[i], z1]], [0, 0, 1])
    for (const [p, q, s] of [[line[0], o[0], 0], [line[line.length - 1], o[o.length - 1], line.length - 1]] as [XY, XY, number][]) {
      const t = s ? [line[s][0] - line[s - 1][0], line[s][1] - line[s - 1][1], 0] : [line[0][0] - line[1][0], line[0][1] - line[1][1], 0]
      quad(part, [[...p, z0], [...q, z0], [...q, z1], [...p, z1]], t as V3)
    }
  }
  solid(b, 0.4, 0, 10.5, 9, conc)
  // The front wall stands toward the track, its back against the first row.
  const fo = off(f, -0.35)
  wall(conc, fo, 0, () => 2.65, -1)
  wall(conc, f, ZF - 0.1, () => 2.65, 1)
  for (let i = 0; i < f.length - 1; i++) quad(conc, [[...f[i], 2.65], [...f[i + 1], 2.65], [...fo[i + 1], 2.65], [...fo[i], 2.65]], [0, 0, 1])
  for (const i of [0, n]) {
    const s = secs[i], t = i ? [f[n][0] - f[n - 1][0], f[n][1] - f[n - 1][1], 0] : [f[0][0] - f[1][0], f[0][1] - f[1][1], 0]
    const L = Math.hypot(t[0], t[1]), k = 0.45 / L, e = (p: XY): XY => [p[0] + t[0] * k, p[1] + t[1] * k]
    // The end walls follow the rake, 0.7 above the steps, as in the photo of the north-west end.
    endWall(conc, { f: e(s.f), b: e(s.b) }, 0, ZF + 0.9, ZB + 0.9, t as V3)
    const A: V3[] = [[...s.f, ZF + 0.9], [...s.b, ZB + 0.9], [...e(s.b), ZB + 0.9], [...e(s.f), ZF + 0.9]]
    quad(conc, A, [0, 0, 1])
    quad(conc, [[...s.f, ZF], [...s.b, ZB], [...s.b, ZB + 0.9], [...s.f, ZF + 0.9]], [-t[0], -t[1], 0])
    quad(conc, [[...s.f, 0], [...e(s.f), 0], [...e(s.f), ZF + 0.9], [...s.f, ZF + 0.9]], [s.f[0] - s.b[0], s.f[1] - s.b[1], 0])
    quad(conc, [[...s.b, 0], [...e(s.b), 0], [...e(s.b), ZB + 0.9], [...s.b, ZB + 0.9]], [s.b[0] - s.f[0], s.b[1] - s.f[1], 0])
  }

  // ---- Barrier round the track: white with red panels, and the catch fence ----
  for (const [line, side] of [[WALL_A, 1], [WALL_B, 1], [WALL_C, 1]] as [XY[], number][]) {
    const m = Math.round(length(line) / (detail ? 3 : 6)), q = sample(line, m), o = off(q, 0.6 * side)
    // The outside of the bend is to the right on the horseshoe and the arc alike.
    for (let i = 0; i < m; i++) {
      const pan = (detail ? Math.floor(i / 2) : i) % 2 ? red : stone, d: V3 = [o[i][0] - q[i][0], o[i][1] - q[i][1], 0]
      quad(pan, [[...q[i], 0], [...q[i + 1], 0], [...q[i + 1], 1.7], [...q[i], 1.7]], [-d[0], -d[1], 0])
      quad(stone, [[...o[i], 0], [...o[i + 1], 0], [...o[i + 1], 1.7], [...o[i], 1.7]], d)
      quad(stone, [[...q[i], 1.7], [...q[i + 1], 1.7], [...o[i + 1], 1.7], [...o[i], 1.7]], [0, 0, 1])
    }
    for (const [i, j] of [[0, 1], [m, m - 1]]) quad(stone, [[...q[i], 0], [...o[i], 0], [...o[i], 1.7], [...q[i], 1.7]], [q[i][0] - q[j][0], q[i][1] - q[j][1], 0])
    if (detail) {
      const post = sample(off(line, 0.3), Math.round(length(line) / 5))
      for (const p of post) box(slate, [p[0], p[1], 3.2], [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [0.05, 0.05, 1.5])
      for (let i = 0; i < post.length - 1; i++) {
        const u: V3 = [post[i + 1][0] - post[i][0], post[i + 1][1] - post[i][1], 0], l = Math.hypot(u[0], u[1]), e: V3 = [u[0] / l, u[1] / l, 0]
        for (const z of [3.1, 4.65]) box(slate, [(post[i][0] + post[i + 1][0]) / 2, (post[i][1] + post[i + 1][1]) / 2, z], [e, [-e[1], e[0], 0], [0, 0, 1]], [l / 2, 0.035, 0.035], true)
      }
    }
  }
  // The small metal bleacher at the north-east gate.
  {
    const s = new Part(), c = new Part(), k = detail ? 5 : 1
    if (detail) for (let i = 0; i < k; i++) block(s, -6.5, -2.2 + i * 0.9, 6.5, -1.3 + i * 0.9, 0, 0.9 + i * 0.4)
    else { quad(s, [[-6.5, -2.2, 0.8], [6.5, -2.2, 0.8], [6.5, 2.3, 2.7], [-6.5, 2.3, 2.7]], [0, -1, 2]); quad(c, [[-6.5, -2.2, 0], [6.5, -2.2, 0], [6.5, -2.2, 0.8], [-6.5, -2.2, 0.8]], [0, -1, 0]); quad(c, [[-6.5, 2.3, 0], [6.5, 2.3, 0], [6.5, 2.3, 2.7], [-6.5, 2.3, 2.7]], [0, 1, 0]); for (const x of [-6.5, 6.5]) quad(c, [[x, -2.2, 0], [x, 2.3, 0], [x, 2.3, 2.7], [x, -2.2, 0.8]], [x, 0, 0]) }
    put(s, stone, [13.5, 98.5], -127); put(c, conc, [13.5, 98.5], -127)
  }

  // ---- Press box, in its own frame: u toward the field, v north ----
  {
    const C: XY = [-66, -2], B = -14, w = new Part(), g = new Part(), r = new Part(), k = new Part(), st = new Part()
    const P: XY[] = [[-4.3, -9.7], [2.6, -9.5], [3.0, 12.5], [-3.9, 13.6]]
    prism(P, 0, 17.4, w, k); prism(P.map(([u, v]) => [u + Math.sign(u) * 0.1, v + Math.sign(v) * 0.1] as XY), 17.4, 17.65, st, k)
    // Two storeys of glass along the front, turning the corners.
    const front = 22, south = 6.9, north = 6.99
    for (const [z0, z1] of [[8.9, 10.95], [12.8, 15.1]]) {
      const m = detail ? 11 : 1
      for (let i = 0; i < m; i++) panel(g, P[1], P[2], 0.05 + front * i / m + (detail ? 0.05 : 0), front * (i + 1) / m - 0.05, z0, z1, 0.05)
      panel(g, P[0], P[1], south - 3.3, south - 0.05, z0, z1, 0.05); panel(g, P[2], P[3], 0.05, 3.3, z0, z1, 0.05)
    }
    if (detail) {
      for (const z of [8.8, 11.0, 12.7, 15.15]) panel(st, P[1], P[2], 0, front, z, z + 0.1, 0.08)
      panel(st, P[1], P[2], 9.6, 11.2, 8.0, 10.2, 0.07)
      panel(g, P[1], P[2], 9.75, 11.05, 8.1, 10.05, 0.09)
      // BOWMAN GRAY STADIUM in dark metal capitals.
      const t = word('BOWMAN GRAY STADIUM', 0.8), h = 14.6 / t.width
      for (const l of t.letters) {
        const pen = new Pen(); GLYPHS[l.ch][1](pen)
        strokes(k, pen.paths, { lines: [0.1, 0.9], width: 0.2, depth: 0.08, place: (x, y, d) => {
          const s = 2.6 + (l.x + x * l.k) * h, a = s / front
          return [P[1][0] + (P[2][0] - P[1][0]) * a + 0.03 + d, P[1][1] + (P[2][1] - P[1][1]) * a, 15.65 + y * l.k * h]
        } })
      }
    }
    // Roof: the shelter on posts, the stair head, two plant boxes.
    block(st, -2.3, -8.1, 1.4, -1.5, 19.4, 19.65, st, true)
    for (const u of [-2.1, 1.2]) for (const v of [-7.9, -4.8, -1.7]) block(k, u - 0.09, v - 0.09, u + 0.09, v + 0.09, 17.4, 19.4)
    block(w, -4.2, -9.4, -2.5, -2.1, 17.4, 19.5, k)
    block(st, -3.2, 6.8, -1.4, 10.4, 17.4, 18.1); block(st, -3.2, 1.5, -1.4, 5.2, 17.4, 18.1)
    block(w, -6.5, -2.4, -4.2, 2.8, 0, 17.6, k)
    // Decks either side, red canopy to the north and a pale one to the south.
    const deck = (v0: number, v1: number, u1a: number, u1b: number, top: Part) => {
      const q: XY[] = [[-3.6, v0], [u1a, v0], [u1b, v1], [-3.2, v1]]
      prism(q, 0, 10.3, w, w)
      const z = 11.7, o = q.map(([a, c]) => [a, c] as XY)
      prism(o, z, z + 0.18, top, top)
      quad(top, [[...o[0], z], [...o[1], z], [...o[2], z], [...o[3], z]], [0, 0, -1])
      for (const [a, c] of o) block(k, a - 0.08 * Math.sign(a) - 0.08, c + (c === v0 ? 0.02 : -0.18), a - 0.08 * Math.sign(a) + 0.08, c + (c === v0 ? 0.18 : -0.02), 10.3, z)
      if (detail) railing(r, [q[1], q[2]], () => 10.3, 2.2, 1.0)
    }
    deck(13.9, 22.5, 0.8, -0.2, r); deck(-19.6, -10.2, -0.3, 1.5, st)
    // Red chairs in front of the box, on the stand's rake (front line u = 14.9, back -4.4).
    const at = (u: number): number => ZF + (ZB - ZF) * (14.9 - u) / 19.3
    const nr = detail ? 8 : 1
    for (let i = 0; i < nr; i++) {
      const a = 14.3 - 11 * i / nr, c = 14.3 - 11 * (i + 0.55) / nr
      if (detail) block(r, c, -9.2, a, 12.2, 0, at(c) + 0.75)
      else {
        const f0 = at(14.3), f1 = at(3.3), h = 0.45
        quad(r, [[14.3, -9.2, f0 + h], [14.3, 12.2, f0 + h], [3.3, 12.2, f1 + h], [3.3, -9.2, f1 + h]], [1, 0, 2])
        quad(r, [[14.3, -9.2, f0 - 0.3], [14.3, 12.2, f0 - 0.3], [14.3, 12.2, f0 + h], [14.3, -9.2, f0 + h]], [1, 0, 0])
        for (const [v, d] of [[-9.2, -1], [12.2, 1]]) quad(r, [[14.3, v, f0 - 0.3], [3.3, v, f1 - 0.3], [3.3, v, f1 + h], [14.3, v, f0 + h]], [0, d, 0])
      }
    }
    for (const [a, t] of [[w, conc], [g, win], [r, red], [k, slate], [st, stone]] as const) put(a, t, C, B)
  }
  // The roofed deck at the top of the east stand.
  {
    const s = new Part(), c = new Part(), k = new Part()
    block(s, -3.7, -6, 3.7, 6, 14.95, 15.2, s, true)
    block(c, -1.5, -6, 3.5, 6, 0, 10.6)
    for (const u of [-1.3, 3.3]) for (const v of [-5.8, 0, 5.8]) block(k, u - 0.1, v - 0.1, u + 0.1, v + 0.1, 10.6, 14.95)
    put(s, stone, [59.4, 28], -17); put(c, conc, [59.4, 28], -17); put(k, slate, [59.4, 28], -17)
  }

  // ---- Field house, in its own frame: u along the front, v north ----
  {
    const C: XY = [-32, 124], B = -14.6
    const s = new Part(), r = new Part(), k = new Part(), g = new Part()
    const EA = 8.3, RT = 11.05, ST = 10.25, WELL = 8.34
    // Ground storey in brick, the upper in stucco (brick in the middle), a pale course between them.
    const store = (u0: number, v0: number, u1: number, v1: number, up: Part) => {
      block(r, u0, v0, u1, v1, 0, 4.0); block(s, u0 - 0.08, v0 - 0.08, u1 + 0.08, v1 + 0.08, 4.0, 4.4, s, true); block(up, u0, v0, u1, v1, 4.4, EA + 0.05, k)
    }
    store(-29.2, -7.7, -18.7, 9.1, s)
    store(-18.7, -8.4, -2.3, 7.4, r)
    store(-2.3, -8.4, 9.3, 9.1, s)
    store(9.3, -10.7, 27.4, 9.1, s)
    // The pale course under the scoreboard, and the stucco of the recess behind the north porch.
    block(s, -18.7, -8.55, -2.3, -8.3, 7.3, 7.6, s, true)
    quad(s, [[-18.7, 7.41, 4.4], [-2.3, 7.41, 4.4], [-2.3, 7.41, EA], [-18.7, 7.41, EA]], [0, 1, 0])
    // The front terrace: brick below, a pale deck with its curved bay, columns under it.
    prism([[-29.2, -10.2], [-18.7, -10.2], [-18.7, -7.6], [-29.2, -7.6]], 0, 4.0, r, null)
    prism([[-18.7, -10.6], [-13.4, -10.6], [-13.4, -8.3], [-18.7, -8.3]], 0, 4.0, r, null)
    prism([[-6.4, -10.6], [9.3, -10.6], [9.3, -8.3], [-6.4, -8.3]], 0, 4.0, r, null)
    const bay: XY[] = Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1 + i / 8); return [-9.9 + 3.6 * Math.cos(a), -10.8 + 2.1 * Math.sin(a)] })
    const deck: XY[] = [[-29.4, -10.4], [-18.7, -10.4], [-18.7, -10.8], ...bay, [9.3, -10.8], [9.3, -8.3], [-18.6, -8.3], [-18.6, -7.6], [-29.4, -7.6]]
    prism(deck, 3.95, 4.4, s, s)
    prism(deck, 3.94, 3.95, s, null)
    { // underside of the deck where it is seen, over the entrance
      const q = bay
      for (let i = 0; i < q.length - 1; i++) quad(s, [[...q[i], 3.95], [...q[i + 1], 3.95], [q[i + 1][0], -8.3, 3.95], [q[i][0], -8.3, 3.95]], [0, 0, -1])
    }
    for (const u of [-11.7, -8.1]) cylinder(s, [u, -12.1], 0.28, 0, 3.95, detail ? 12 : 8)
    if (detail) railing(s, [[-29.3, -7.8], [-29.3, -10.3], [-18.8, -10.3], ...bay, [9.2, -10.7]], () => 4.4, 1.3, 1.05)
    // Porch columns under the west pavilion's eaves.
    for (const u of [-28.9, -24, -19.1]) block(s, u - 0.25, -9.1, u + 0.25, -8.6, 4.4, EA)
    block(s, -29.4, -9.3, -18.6, -7.6, EA - 0.3, EA, s, true)

    /** One side of a mansard: the eave from a to b, the ridge from c to d above it, a drop to the flat roof behind. */
    const slope = (p: Part, a: XY, b: XY, c: XY, d: XY, top: number, ribs = true, m0 = true, m1 = true) => {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), o: V3 = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L, 0], over = 0.35
      const e0 = m0 ? over : 0, e1 = m1 ? over : 0
      // The overhang is mitred where the next side turns the corner (m0, m1).
      const A: XY = [a[0] + o[0] * over + o[1] * e0, a[1] + o[1] * over - o[0] * e0], D: XY = [b[0] + o[0] * over - o[1] * e1, b[1] + o[1] * over + o[0] * e1]
      quad(p, [[...A, EA - 0.12], [...D, EA - 0.12], [...d, top], [...c, top]], [o[0], o[1], 0.8])
      quad(s, [[...A, EA - 0.75], [...D, EA - 0.75], [...D, EA - 0.12], [...A, EA - 0.12]], o)
      quad(s, [[...A, EA - 0.75], [...D, EA - 0.75], [...b, EA - 0.75], [...a, EA - 0.75]], [0, 0, -1])
      quad(k, [[...c, WELL], [...d, WELL], [...d, top], [...c, top]], [-o[0], -o[1], 0])
      // Standing seams.
      if (detail && ribs) for (let i = 1, m = Math.round(L / 1.2); i < m; i++) {
        const t = i / m, e: XY = [A[0] + (D[0] - A[0]) * t, A[1] + (D[1] - A[1]) * t], len = Math.hypot(d[0] - c[0], d[1] - c[1])
        const x = Math.min(len, Math.max(0, (e[0] - c[0]) * (d[0] - c[0]) / (len || 1) + (e[1] - c[1]) * (d[1] - c[1]) / (len || 1)))
        const h: XY = len ? [c[0] + (d[0] - c[0]) * x / len, c[1] + (d[1] - c[1]) * x / len] : c
        const y: V3 = [h[0] - e[0], h[1] - e[1], top - EA + 0.12], yl = Math.hypot(...y), uy = y.map((q) => q / yl) as V3, ux: V3 = [-o[1], o[0], 0]
        const nz: V3 = [ux[1] * uy[2], -ux[0] * uy[2], ux[0] * uy[1] - ux[1] * uy[0]]
        const sg = nz[2] < 0 ? -1 : 1
        box(p, [(e[0] + h[0]) / 2, (e[1] + h[1]) / 2, (EA - 0.12 + top) / 2], [ux, uy, nz.map((q) => q * sg) as V3], [0.04, yl / 2 - 0.1, 0.07])
      }
    }
    // West pavilion, red on all four sides.
    const w0 = -29.4, w1 = -18.6, a0 = -27.1, a1 = -20.9
    slope(r, [w0, -9.2], [w1, -9.2], [a0, -6.8], [a1, -6.8], RT)
    slope(r, [w1, 9.2], [w0, 9.2], [a1, 6.8], [a0, 6.8], RT)
    slope(r, [w0, 9.2], [w0, -9.2], [a0, 6.8], [a0, -6.8], RT)
    slope(r, [w1, -9.2], [w1, 9.2], [a1, -6.8], [a1, 6.8], RT, false)
    // Middle pavilion: red to the front and back.
    slope(r, [-2.4, -8.6], [10.6, -8.6], [0, -6.2], [10.6, -6.2], RT, true, true, false)
    slope(r, [7, 9.2], [-2.4, 9.2], [7, 6.8], [0, 6.8], RT, true, false, true)
    slope(r, [-2.4, 9.2], [-2.4, -8.6], [0, 6.8], [0, -6.2], RT, false)
    quad(r, [[10.6, -8.95, EA - 0.12], [10.6, -6.2, EA - 0.12], [10.6, -6.2, RT], [10.6, -6.2, RT]], [1, 0, 0])
    quad(r, [[7, 9.55, EA - 0.12], [7, 6.8, EA - 0.12], [7, 6.8, RT], [7, 6.8, RT]], [1, 0, 0])
    // East block in slate.
    slope(k, [9.3, -10.8], [27.5, -10.8], [11, -8.4], [25.1, -8.4], ST)
    slope(k, [27.5, -10.8], [27.5, 9.2], [25.1, -8.4], [25.1, 6.8], ST)
    slope(k, [27.5, 9.2], [7, 9.2], [25.1, 6.8], [7, 6.8], ST, true, true, false)
    slope(k, [9.3, -8.6], [9.3, -10.8], [11, -8.4], [11, -8.4], ST, false, false, true)
    quad(k, [[10.6, -8.4, WELL], [11, -8.4, WELL], [11, -8.4, ST], [10.6, -8.4, WELL]], [0, 1, 0])
    // The long slate roof between the pavilions, hipped at its ends.
    const R0: V3 = [-21, 0, 12.65], R1: V3 = [1.2, 0, 12.65], z0 = 8.35
    const c4: V3[] = [[-25, -8.7, z0], [3.4, -8.7, z0], [3.4, 8, z0], [-25, 8, z0]]
    quad(k, [c4[0], c4[1], R1, R0], [0, -1, 1]); quad(k, [c4[2], c4[3], R0, R1], [0, 1, 1])
    quad(k, [c4[1], c4[2], R1, R1], [1, 0, 1]); quad(k, [c4[3], c4[0], R0, R0], [-1, 0, 1])
    /** A barrel roof along v between v0 and v1, closed at both ends. */
    const barrel = (p: Part, u0: number, u1: number, v0: number, v1: number, zs: number, zc: number, m: number, thick = 0, endPart = s) => {
      const h = (u1 - u0) / 2, rise = zc - zs, R = (h * h + rise * rise) / (2 * rise), t0 = Math.asin(h / R), c = (u0 + u1) / 2
      const q = (i: number, rr = R): [number, number] => { const t = -t0 + 2 * t0 * i / m; return [c + rr * Math.sin(t), zc - R + rr * Math.cos(t)] }
      for (let i = 0; i < m; i++) {
        const [xa, za] = q(i), [xb, zb] = q(i + 1), na: V3 = [xa - c, 0, za - zc + R], nb: V3 = [xb - c, 0, zb - zc + R]
        quad(p, [[xa, v0, za], [xb, v0, zb], [xb, v1, zb], [xa, v1, za]], [na[0] + nb[0], 0, na[2] + nb[2]], [na, nb, nb, na])
        const [ia, ja] = thick ? q(i, R - thick) : [xa, zs], [ib, jb] = thick ? q(i + 1, R - thick) : [xb, zs]
        for (const [v, d] of [[v0, -1], [v1, 1]]) quad(endPart, [[xa, v, za], [xb, v, zb], [ib, v, jb], [ia, v, ja]], [0, d, 0])
        if (thick) quad(endPart, [[ia, v0, ja], [ib, v0, jb], [ib, v1, jb], [ia, v1, ja]], [-na[0], 0, -na[2]])
      }
    }
    const seg = detail ? 14 : 8
    // North: the vaulted porch on two columns, a glazed wall behind it.
    barrel(k, -15.4, -5.0, 0.8, 10.3, 10.0, 11.75, seg, 0.45)
    for (const u of [-14.9, -5.5]) { block(r, u - 0.6, 8.6, u + 0.6, 9.8, 0, 4.4); cylinder(s, [u, 9.2], 0.36, 4.4, 9.75, detail ? 14 : 8); block(s, u - 0.6, 7.3, u + 0.6, 9.9, 9.4, 10.05, s, true) }
    block(s, -14.6, 7.3, -5.8, 10.0, 3.95, 4.4, s, true)
    quad(s, [[-15, 7.42, 8.2], [-5.4, 7.42, 8.2], [-5.4, 7.42, 10.6], [-15, 7.42, 10.6]], [0, 1, 0])
    for (let i = 0; i < 5; i++) quad(g, [[-14 + i * 1.66, 7.46, 4.5], [-12.5 + i * 1.66, 7.46, 4.5], [-12.5 + i * 1.66, 7.46, 10.2], [-14 + i * 1.66, 7.46, 10.2]], [0, 1, 0])
    if (detail) { railing(s, [[-14.5, 9.9], [-5.9, 9.9]], () => 4.4, 1.3, 1.05); for (const z of [6.6, 8.4]) quad(s, [[-14.2, 7.5, z], [-5.6, 7.5, z], [-5.6, 7.5, z + 0.14], [-14.2, 7.5, z + 0.14]], [0, 1, 0]) }
    // South: the vault behind the scoreboard, on a stucco block.
    barrel(k, -15, -4.9, -8.3, -0.6, 10.6, 12.45, seg)
    block(s, -14.95, -8.25, -4.95, -2.6, 8.2, 10.62, k)
    // Eyebrow louvres in the red roofs over the track side.
    if (detail) for (const [u, v] of [[-24, -8.6], [4.8, -8]]) barrel(r, u - 1.25, u + 1.25, v, v + 1.6, 8.95, 9.75, 8, 0, k)
    // Two chimneys on the ridge.
    for (const u of [-16, -4.3]) { block(r, u - 0.65, -0.6, u + 0.65, 0.6, 11.5, 14.1); block(s, u - 0.8, -0.75, u + 0.8, 0.75, 14.1, 14.5, s, true) }

    // ---- Scoreboard ----
    const sc = -9.95, hw = 4.95, bz0 = 7.6, bz1 = 13, fv = -9.0, rise = 0.95
    block(k, sc - hw, fv, sc + hw, -8.4, bz0, bz1, k, true)
    { // the arched top
      const R = (hw * hw + rise * rise) / (2 * rise), m = detail ? 14 : 8, q = (i: number): [number, number] => { const u = -hw + 2 * hw * i / m; return [sc + u, bz1 - R + rise + Math.sqrt(R * R - u * u)] }
      for (let i = 0; i < m; i++) {
        const [xa, za] = q(i), [xb, zb] = q(i + 1)
        quad(k, [[xa, fv, bz1], [xb, fv, bz1], [xb, fv, zb], [xa, fv, za]], [0, -1, 0]); quad(k, [[xa, -8.4, bz1], [xb, -8.4, bz1], [xb, -8.4, zb], [xa, -8.4, za]], [0, 1, 0])
        quad(k, [[xa, fv, za], [xb, fv, zb], [xb, -8.4, zb], [xa, -8.4, za]], [xa + xb - 2 * sc, 0, 20])
      }
    }
    const face = (p: Part, u0: number, u1: number, z0: number, z1: number) => quad(p, [[u0, fv - 0.05, z0], [u1, fv - 0.05, z0], [u1, fv - 0.05, z1], [u0, fv - 0.05, z1]], [0, -1, 0])
    face(g, sc - 2.8, sc + 2.8, bz0 + 0.25, bz1 - 0.2)
    for (const [u0, u1] of [[sc - hw + 0.15, sc - 3.0], [sc + 3.0, sc + hw - 0.15]]) { face(s, u0, u1, bz0 + 2.8, bz1 - 0.15); face(s, u0, u1, bz0 + 0.15, bz0 + 2.6) }
    // The arched name and STADIUM under it, in red.
    const sign = word('BOWMAN GRAY'), H = 1.08, R = 11.4, zR = bz1 + 0.86 - R, k0 = 8.3 / (sign.width * H)
    for (const l of sign.letters) {
      const pen = new Pen(); GLYPHS[l.ch][1](pen)
      strokes(neon, pen.paths, { lines: [0.095, 0.905], width: 0.19, depth: 0.16, back: true, place: (x, y, d) => {
        const a = ((l.x + x) * k0 * H - 4.15) / R, q = R + y * H
        const local: V3 = [sc + q * Math.sin(a), fv - 0.12 - d, zR + q * Math.cos(a)]
        return local
      } })
    }
    if (detail) {
      const t = word('STADIUM'), h = 0.56, k1 = 2.95 / (t.width * h)
      for (const l of t.letters) { const pen = new Pen(); GLYPHS[l.ch][1](pen); strokes(neon, pen.paths, { lines: [0.085, 0.915], width: 0.17, depth: 0.15, place: (x, y, d) => [sc - 1.475 + (l.x + x) * k1 * h, fv - 0.05 - d, bz1 - 0.02 + y * h] }) }
    }

    // ---- Openings ----
    /** A white-framed window on a wall along v = const (dir -1 faces the track) with a lintel over ground-floor ones. */
    const W = (u: number, v: number, dir: 1 | -1, w: number, z0: number, z1: number, lintel = false, arch = false, x?: number) => {
      const a: XY = x !== undefined ? [x, 100] : dir < 0 ? [-100, v] : [100, v], b: XY = x !== undefined ? [x, -100] : dir < 0 ? [100, v] : [-100, v]
      const [A, B, c] = x !== undefined ? (dir > 0 ? [b, a, u + 100] : [a, b, 100 - u]) : [a, b, dir < 0 ? u + 100 : 100 - u]
      if (detail) panel(s, A, B, c - w / 2 - 0.12, c + w / 2 + 0.12, z0 - 0.12, z1 + (lintel ? 0.4 : 0.12), 0.03, arch)
      panel(g, A, B, c - w / 2, c + w / 2, z0, z1, 0.05, arch)
      if (detail) { panel(s, A, B, c - 0.05, c + 0.05, z0, z1, 0.06); if (!arch) panel(s, A, B, c - w / 2, c + w / 2, (z0 + z1) / 2 - 0.04, (z0 + z1) / 2 + 0.04, 0.06) }
    }
    // Track side, ground: windows and doors along the brick, the entrance under the bay.
    for (const u of [-25.6, -23.2, -20.6]) W(u, -10.2, -1, 1.15, 0.9, 2.75, true)
    for (const u of [-17, -14.7, -4.7, -2, 3.8]) W(u, -10.6, -1, 1.15, 0.9, 2.75, true)
    for (const [u, v] of [[-27.8, -10.2], [1, -10.6]]) { panel(s, [-100, v], [100, v], u + 99.45, u + 100.55, 0.1, 2.75, 0.03) }
    panel(g, [-100, -8.4], [100, -8.4], 100 - 12.2, 100 - 7.6, 0.2, 3.0, 0.05)
    // Track side, upper: the club's glazing in the brick, windows in the stucco.
    for (const [u, w] of [[-14.7, 3.9], [-9.9, 2.7], [-5.1, 3.9]]) W(u, -8.4, -1, w, 4.7, 6.9)
    // White double doors in the middle of the two wide openings.
    if (detail) for (const u of [-14.7, -5.1]) for (const d of [-0.95, 0, 0.95]) panel(s, [-100, -8.4], [100, -8.4], u + 100 + d - 0.09, u + 100 + d + 0.09, 4.5, 6.9, 0.07)
    for (const u of [-26.4, -23.2, -20.2]) W(u, -7.7, -1, 1.3, 5.3, 6.9)
    for (const u of [0.4, 3.6, 6.8]) W(u, -8.4, -1, 1.3, 5.3, 6.9)
    // North side: arched windows under stucco gables, square ones between.
    const gable = (u: number, wall: number) => {
      const q: XY[] = [[u - 1.5, EA - 0.3], [u + 1.5, EA - 0.3], [u + 1.5, EA + 0.7], [u + 0.75, EA + 1.0], [u + 0.6, EA + 2.0], [u - 0.6, EA + 2.0], [u - 0.75, EA + 1.0], [u - 1.5, EA + 0.7]]
      const v = wall + 0.6, bk = wall - 1.9
      // The bay under it stands just clear of the eave, so the window's head shows whole.
      block(s, u - 1.5, wall, u + 1.5, v, 4.35, EA - 0.29, s, true)
      for (let i = 2; i <= q.length; i++) { const a = q[i - 1], b = q[i % q.length]; quad(s, [[a[0], v, a[1]], [b[0], v, b[1]], [b[0], bk, b[1]], [a[0], bk, a[1]]], [b[1] - a[1], 0, a[0] - b[0]]) }
      for (const [a, b, c, d] of [[0, 1, 2, 7], [7, 2, 3, 6], [6, 3, 4, 5]]) quad(s, [a, b, c, d].map((i) => [q[i][0], v, q[i][1]] as V3), [0, 1, 0])
      quad(s, [[q[0][0], v, EA - 0.3], [q[1][0], v, EA - 0.3], [q[1][0], wall, EA - 0.3], [q[0][0], wall, EA - 0.3]], [0, 0, -1])
    }
    for (const u of [17.4, 2.4, -24]) { gable(u, 9.1); W(u, 9.7, 1, u > 10 ? 2.1 : 1.6, 4.9, 7.8, false, true) }
    for (const u of [23.6, 20.7, 14.1, 11.4]) W(u, 9.1, 1, 1.15, 5.1, 7)
    for (const u of [23.6, 20.7, 14.1, 11.4, 3.6, 1.2, -22.8, -25.2]) W(u, 9.1, 1, 1.15, 0.9, 2.75, true)
    // Red-hooded door under the wide arched window.
    barrel(r, 16, 18.8, 9.1, 11, 2.9, 3.9, detail ? 10 : 6, 0.2)
    for (const u of [16.15, 18.65]) block(r, u - 0.2, 10.4, u + 0.2, 10.9, 0, 3.0)
    panel(g, [100, 9.1], [-100, 9.1], 100 - 18.2, 100 - 16.6, 0.1, 2.7, 0.05)
    // Ends: four upper windows and a door on the east; a like row on the west, where a photo shows two of them.
    for (const v of [-7.5, -3.8, 1.6, 5.6]) W(v, 0, 1, 1.3, 5.1, 7, false, false, 27.4)
    for (const v of [-5.4, -1.8, 1.8, 5.4]) W(v, 0, -1, 1.3, 5.1, 7, false, false, -29.2)
    panel(s, [27.4, -100], [27.4, 100], 102, 103.1, 0.05, 2.6, 0.04)
    // Plant on the flat roof.
    for (const [u, v, a, c] of [[4.6, -1.5, 1.7, 2], [12.7, -2.4, 0.8, 1.8], [23, -1, 1.2, 3], [20.3, -7, 3, 0.9], [19.2, 3.6, 1.9, 0.7], [-25, 3, 1.1, 1.8]]) block(s, u - a, v - c, u + a, v + c, WELL, WELL + 1.5)

    for (const [a, t] of [[s, stone], [r, red], [k, slate], [g, win]] as const) put(a, t, C, B)
  }

  // ---- Light masts ----
  const lamps = new Part()
  for (const at of [[-62.8, -43], [73, 0.5], [50.5, 72], [-81, 39]] as XY[]) mast(slate, lamps, at, [-7, 12], 0, 34.3, detail, 5.4)

  // The sign was built in the field house's frame.
  const sign = new Part(); put(neon, sign, [-32, 124], -14.6)

  const lit = (p: V3, nn: V3) => p[1] < 85 && p[2] < 10 && nn[2] > 0.5 ? 0.35 : 0
  return [
    { part: stone, material: { ...PALETTE.stone, floodlight: lit } },
    { part: conc, material: { ...finish('concrete', 0xb9b3a7), floodlight: lit } },
    { part: red, material: { ...finish('race-red', 0xb25d51), floodlight: lit } },
    { part: slate, material: finish('slate-blue', 0x5f6a75) },
    { part: win, material: PALETTE.window },
    { part: sign, material: finish('neon-red', 0xd63a3c) },
    { part: lamps, material: FLOODLIGHT },
  ]
}

if (import.meta.main) for (const detail of [false, true])
  await writeLod('wsnc-bowman-gray-stadium', 'Bowman Gray Stadium', build(detail), { generator: 'generators/wsnc-bowman-gray-stadium.ts' }, detail)
