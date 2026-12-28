/**
 * Brooks Field at Wallace Wade Stadium, Duke University, Durham, North
 * Carolina (Horace Trumbauer, 1929; rebuilt 2014-17 with the Blue Devil
 * Tower; the terraced north end of 2024): procedural, CC0-1.0, no textures.
 * bun generators/dur-wallace-wade.ts writes both levels.
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Origin: the centroid
 * of the nodes of OSM way/664165390 (-78.94203, 35.99541). z = 0 is the
 * field, the lowest ground under the model. The horseshoe is dug into a
 * valley 14 m deep and open to the south, and the map's terrain already
 * holds it (Mapterhorn z13: 0.3 at the field, 14.1 on the rim), so
 * `elevation` is 0.
 *
 * What makes it read as itself: the deep horseshoe of royal blue and pale
 * bare benches over a brick field wall with two notched corners; the curved
 * glass front of the Blue Devil Tower over its hanging club deck; the green
 * terraces of the north end; and the video board on brick piers across the
 * open end, lettered BROOKS FIELD and WALLACE WADE STADIUM.
 *
 * Evidence
 * - OpenStreetMap (ODbL): way/625303137 the stands, way/625303138 the Blue
 *   Devil Tower, way/1156778407 the video board, way/133334235 the field.
 * - NC OneMap orthophoto, latest ("NC OneMap terms: free and unrestricted
 *   use"), https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer:
 *   aisles, which blocks are blue, the terraces and their stairs, the club
 *   deck, the tower's roofs, the scoreboard booth, shadow lengths.
 * - Photos, Wikimedia Commons (https://commons.wikimedia.org/wiki/):
 *   P1 File:Wallace_Wade_Stadium_2018_panoramic.jpg, User:B, CC BY-SA 4.0
 *   P2 File:Duke_football_vs_NC_State_2025.jpg, Jlm87, CC BY-SA 4.0
 *   P3 File:2018_Virginia_Tech_@_Duke_opening_kickoff.jpg, User:B, CC BY-SA 4.0
 *   P4 File:Wallace_Wade_Stadium_Blue_Devil_Tower.jpg, User:B, CC BY-SA 4.0 (west front)
 *   P5 File:Wallace_Wade_Stadium_Blue_Devil_Tower_under_construction.jpg, B, CC BY-SA 4.0 (2015)
 *   P6 File:Wallace_Wade_Stadium_01.jpg, Jrcla2, public domain (2010, the stands before the works)
 * - Wikipedia, "Wallace Wade Stadium": dates, architect, the 13 x 23 m screen,
 *   the "Devils Deck" terraces of 2024.
 *
 * Heights over the field. No lidar covers Durham. Measured with two cameras
 * solved from the field's yard lines and corners, P5 (rms 3 px) and P2 (2 px),
 * which agree to about 0.5 m: club deck parapet 22, tower floors 27.7 and
 * 33.2, eave 38.6, light racks 43, middle canopy 42.6; board 6.4 to 25.7;
 * south stair tower 21; masts 43 to 45. The aerial's shadows give the board,
 * the eave and the upper roof box within 1 m. The rim
 * walk is 14 to 14.6 and the parapet 15.9 (both cameras 16 to 16.4; the terrain
 * outside is 14.1).
 * Scaled on people in P4, about 1.5 m: brick entrance blocks 37 and 39.5, metal
 * wings 32.5, the entrance floor 18.
 * Estimated: the terraces' two levels (plan from the aerial, height from the
 * terrain's slope there), the small scoreboard at
 * the north rim, the underside of the club deck, the third mast's place.
 *
 * The map's terrain is coarse here (z13, about 8 m a pixel, and older than the
 * lowered field and the terraces): it rounds off the foot of the north-west
 * corner and the north end, so about 900 of 17,600 m2 of seats there lie up to
 * 1 m under it. The model keeps the photos' heights.
 *
 * Lettering goes beyond STYLE.md "Famous signs", as the user asked: the
 * board's two name lines and the D, and BLUE DEVIL TOWER over the west door.
 * Left out: adverts, tarpaulins, ribbon boards, gate numbers, the painted
 * field (the map's), hedges in the corners, the concession buildings outside
 * the rim (the map draws them). No photo shows the tower's north and south
 * ends or its south-west wing's end: drawn plain.
 * The tower's silvery wall panels are coated, not bare metal: matte.
 * Night: windows glow; letters, screen and floodlights are `neon`.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { box, prism, quad, type XY } from './dc-nationals-park'
import { block, mix, panel, railing, wall, writeLod } from './clt-stadium-kit'
import { Pen, type Pt } from './lettering'

const RIM = 14.6, WALL = 2.6 // the front row's bench tops

/** `n` + 1 points evenly along a line. */
function sample(line: XY[], n: number): XY[] {
  const d = [0]
  for (let i = 1; i < line.length; i++) d.push(d[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]))
  return Array.from({ length: n + 1 }, (_, k) => {
    const t = (d[d.length - 1] * k) / n
    let i = 1
    while (i < d.length - 1 && d[i] < t) i++
    return mix(line[i - 1], line[i], (t - d[i - 1]) / (d[i] - d[i - 1]))
  })
}
/** A line moved `d` metres to the right of travel. */
const off = (line: XY[], d: number): XY[] => line.map((p, i) => {
  const q = line[Math.max(0, i - 1)], r = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(r[0] - q[0], r[1] - q[1])
  return [p[0] + ((r[1] - q[1]) / l) * d, p[1] - ((r[0] - q[0]) / l) * d]
})

// Everything runs from the south-west end round the north to the south-east, the field on the right.
const TF: XY[] = [[-33.9, -64], [-40.2, -52.5], [-42.7, -46.4], [-45.9, -38.8], [-49.7, -27.1], [-52.4, -15.6], [-54.2, -4.7], [-55.3, 5], [-55.5, 13], [-55.2, 25.7]] // the tower's glass front
const DECK = off(TF, 8) // the club deck's edge, over the top row of seats
const RIMLINE: XY[] = [[-53.4, 38.5], [-52.7, 43.6], [-50.4, 53.1], [-46.7, 63], [-41.4, 72.3], [-35.9, 79.4], [-29.5, 86], [-17.6, 94.7], [-7.8, 99.1], [0, 101.7], [13, 104.2], [26.5, 104.1], [34, 102.9], [42.8, 100.9], [56, 95], [65.4, 88.7], [72.2, 82.6], [80.3, 72.8], [88.5, 60.3], [96.6, 45.1], [100.9, 34.8], [103.4, 27.4], [108.3, 8.5], [110.2, -4.3], [110.8, -11.5], [110.4, -33.6], [109.5, -42], [108.4, -49.1], [106.5, -57.5], [105, -62.5]]
const between = (a: number, b: number) => RIMLINE.slice(a, b + 1)
const inside = (l: XY[]) => off(l, 3.2)
type Stand = { f: XY[]; b: XY[]; blue: boolean; n: [number, number]; zb: number; low?: boolean }
const T1: XY[] = [[-26.7, 61.1], [-19.7, 70.7], [-9.7, 77.7], [0.7, 83.5], [12.3, 86.5], [24.7, 86.7], [37, 83.3], [47.3, 79]] // terraces: lower edge
const T2: XY[] = [[-33.3, 65.7], [-26.3, 75], [-15.7, 83], [-3, 90.3], [11.7, 93.5], [26.3, 94.7], [41, 91], [51.7, 86.3]]
const STANDS: Stand[] = [
  { f: [[3.2, -75.6], [-0.6, -59.7], [-1.6, -56.1]], b: [[-13.8, -91.2], [-20, -84.3], [-25.7, -77], [-33.9, -64]], blue: false, n: [2, 1], zb: RIM, low: true },
  { f: [[7.2, -53.9], [2, -46.4], [-2.6, -38.4], [-6.5, -30.1], [-9.8, -21.5], [-12.3, -12.6], [-14.1, -3.6], [-15.2, 5.5], [-15.5, 14.7], [-15.1, 23.9], [-14, 33]], b: [[-33.9, -64], ...DECK.slice(1, -1), [-47.2, 25.7], [-50, 38.2]], blue: true, n: [10, 7], zb: 14.3 },
  { f: [[-21.5, 34.1], [-21.1, 37.3], [-18.3, 46.5], [-16, 51]], b: inside(between(0, 4)), blue: false, n: [3, 2], zb: 14.35, low: true },
  { f: [[-16, 51], [-14, 54.9], [-10.6, 59.1]], b: [T1[0], T1[1]], blue: false, n: [1, 1], zb: 10.3, low: true },
  { f: [[-4.1, 52.7], [-1.2, 55.5], [2.3, 58.1], [6.2, 60.1], [10.2, 61.6], [14.5, 62.6], [18.8, 63], [23.2, 62.9], [27.4, 62.2], [31, 61]], b: T1.slice(1, 7), blue: false, n: [5, 4], zb: 10.3 },
  { f: [[34.1, 69.5], [36.5, 68.6], [40.5, 66.6]], b: [T1[6], T1[7]], blue: false, n: [1, 1], zb: 10.3, low: true },
  { f: [[40.5, 66.6], [47.1, 61.6], [54.6, 52.9]], b: inside(between(14, 17)), blue: false, n: [2, 2], zb: 14.35, low: true },
  { f: [[48.3, 48.2], [53.4, 40.5], [57.9, 32.5], [61.8, 24.1], [65, 15.5], [67.5, 6.6], [69.3, -2.4], [70.3, -11.6], [70.7, -20.8], [70.3, -30], [69.3, -39.1]], b: inside(between(17, 26)), blue: true, n: [9, 7], zb: 14.35 },
  { f: [[78.9, -40.6], [82.8, -56.4]], b: inside(between(26, 29)), blue: false, n: [2, 1], zb: 14.35, low: true },
]
/** Duke's iron D, 1 high, 0.8 wide, and the slot through it. */
const D_OUT: XY[] = [[0, 0], [0.56, 0], [0.8, 0.2], [0.8, 0.8], [0.56, 1], [0, 1], [0.12, 0.86], [0.12, 0.14]]
const D_IN: XY[] = [[0.44, 0.13], [0.52, 0.24], [0.52, 0.76], [0.44, 0.87], [0.36, 0.76], [0.36, 0.24]]
type Place = (u: number, v: number, w: number) => V3

/** Weights in cap heights: stem, thin stroke, serif thickness, and how far a serif reaches past its stem. */
export type Face = { stem: number; thin: number; serif: number; over: number }
/**
 * A roman capital 1 high, its width in cap heights and its strokes: the heavy
 * stem and light hairline of the photos (P1 for the board, Cameron's sign for
 * the book weight), with a flat serif on every stem. The small u, k and e are for Cameron's sign.
 */
function capital(ch: string, f: Face, n: number): { w: number; ink: [number, Pt[][]][] } {
  const { stem: T, thin: t, serif: q, over: o } = f, a = o + T / 2, S = new Pen(), H = new Pen(), Q = new Pen(), top = 1 - t / 2, bot = t / 2
  const line = (p: Pen, ...k: Pt[]) => { p.moveTo(k[0]); for (const c of k.slice(1)) p.lineTo(c) }
  const foot = (x: number, up = false, w = T) => line(Q, [x - w / 2 - o, up ? 1 - q / 2 : q / 2], [x + w / 2 + o, up ? 1 - q / 2 : q / 2])
  const stem = (x: number, w = T) => { line(w === T ? S : H, [x, q / 2], [x, 1 - q / 2]); foot(x, false, w); foot(x, true, w) }
  const tick = (x: number, y0: number, y1: number) => line(Q, [x, y0], [x, y1])
  /** A bowl off the stem: light where it leaves and returns, heavy at the side. */
  const bowl = (r: number, y1: number, y0: number) => { const x = r - T / 2, c = a + (x - a) * 0.45, m = (y1 - y0) * 0.27
    line(H, [a, y1], [c, y1]); line(H, [a, y0], [c, y0]); S.moveTo([c, y1 - T / 2 + t / 2]).quadTo([x, y1 - T / 2 + t / 2], [x, y1 - m - 0.02], n).lineTo([x, y0 + m + 0.02]).quadTo([x, y0 + T / 2 - t / 2], [c, y0 + T / 2 - t / 2], n) }
  /** An oval arc from angle k0 through `d` radians. */
  const oval = (w: number, k0: number, d: number) => { const m = Math.round((d / 6.283) * n * 4), r = w / 2 - T / 2; S.paths.push(Array.from({ length: m + 1 }, (_, i): Pt => { const k = k0 + (d * i) / m; return [w / 2 + r * Math.cos(k), 0.5 + (0.5 - T / 2) * Math.sin(k)] })) }
  const draw: Record<string, () => number> = {
    A: () => { line(H, [0.14, q / 2], [0.44, 0.97]); line(S, [0.44, 0.97], [0.78, q / 2]); line(H, [0.24, 0.32], [0.66, 0.32]); foot(0.13, false, t); foot(0.78); return 0.92 },
    B: () => { stem(a); bowl(0.68, top, 0.54); bowl(0.75, 0.54, bot); return 0.76 },
    C: () => { oval(0.8, 0.75, 4.8); tick(0.72, 0.64, 0.98); return 0.8 },
    D: () => { stem(a); bowl(0.86, top, bot); return 0.87 },
    E: () => { stem(a); line(H, [a, top], [0.64, top]); line(H, [a, 0.52], [0.52, 0.52]); line(H, [a, bot], [0.67, bot]); tick(0.64, 0.7, 1); tick(0.67, 0, 0.3); tick(0.52, 0.41, 0.63); return 0.7 },
    F: () => { stem(a); line(H, [a, top], [0.62, top]); line(H, [a, 0.5], [0.52, 0.5]); tick(0.62, 0.7, 1); tick(0.52, 0.39, 0.61); return 0.65 },
    I: () => { stem(a); return a * 2 },
    K: () => { stem(a); line(H, [a, 0.38], [0.7, 0.97]); line(S, [0.36, 0.56], [0.74, q / 2]); foot(0.7, true, t); foot(0.77); return 0.88 },
    L: () => { stem(a); line(H, [a, bot], [0.64, bot]); tick(0.65, 0, 0.32); return 0.68 },
    M: () => { stem(o + t / 2, t); stem(1.02); line(S, [0.16, 0.95], [0.54, 0.08]); line(H, [0.54, 0.08], [0.98, 0.95]); return 1.02 + T / 2 + o },
    N: () => { const b = 0.84; stem(o + t / 2, t); line(H, [b, 0.03], [b, 1 - q / 2]); foot(b, true, t); line(S, [0.12, 0.95], [b - 0.02, 0.08]); return b + t / 2 + o },
    O: () => { oval(0.88, 0, 2 * Math.PI); return 0.88 },
    R: () => { stem(a); bowl(0.7, top, 0.47); line(S, [0.42, 0.47], [0.76, q / 2]); foot(0.8); return 0.9 },
    S: () => { S.moveTo([0.54, 0.76]).cubicTo([0.46, 1 - T / 2], [0.06, 0.98 - T / 2], [0.14, 0.7], n).cubicTo([0.2, 0.5], [0.58, 0.52], [0.52, 0.26], n).cubicTo([0.46, T / 2], [0.16, T / 2 - 0.02], [0.11, 0.24], n); tick(0.58, 0.68, 0.99); tick(0.08, 0.01, 0.33); return 0.66 },
    T: () => { line(S, [0.4, q / 2], [0.4, top]); line(H, [0.05, top], [0.75, top]); foot(0.4); tick(0.05, 0.68, 1); tick(0.75, 0.68, 1); return 0.8 },
    U: () => { const b = 0.8; S.moveTo([a, 1 - q / 2]).lineTo([a, 0.36]).quadTo([a, T / 2], [0.46, T / 2], n); H.moveTo([0.46, T / 2]).quadTo([b, T / 2], [b, 0.38], n).lineTo([b, 1 - q / 2]); foot(a, true); foot(b, true, t); return b + t / 2 + o },
    u: () => { const b = a + 0.4; S.moveTo([a, 0.62]).lineTo([a, 0.24]).quadTo([a, bot], [a + 0.2, bot], n).quadTo([b, bot], [b, 0.26], n); line(S, [b, q / 2], [b, 0.62]); line(Q, [a - T / 2 - o, 0.62], [a, 0.62]); line(Q, [b - T / 2 - o, 0.62], [b, 0.62]); line(Q, [b, q / 2], [b + T / 2 + o, q / 2]); return b + T / 2 + o },
    k: () => { line(S, [a, q / 2], [a, 1.05]); line(Q, [a - T / 2 - o, 1.03], [a, 1.03]); foot(a); line(H, [a, 0.28], [0.52, 0.6]); line(S, [0.3, 0.42], [0.56, q / 2]); foot(0.6); foot(0.5, false, 0); line(Q, [0.4, 0.62], [0.62, 0.62]); return 0.72 },
    e: () => { line(H, [0.08, 0.38], [0.5, 0.38]); S.paths.push(Array.from({ length: 2 * n + 1 }, (_, i): Pt => { const c = 0.2 + (5.2 * i) / (2 * n); return [0.3 + (0.29 - T / 2) * Math.cos(c), 0.33 + (0.33 - T / 2) * Math.sin(c)] })); return 0.58 },
    V: () => { line(S, [0.15, 1 - q / 2], [0.48, 0.04]); line(H, [0.48, 0.04], [0.8, 1 - q / 2]); foot(0.15, true); foot(0.8, true, t); return 0.92 },
    W: () => { line(S, [0.15, 1 - q / 2], [0.42, 0.04]); line(H, [0.42, 0.04], [0.66, 0.94]); line(S, [0.66, 0.94], [0.9, 0.04]); line(H, [0.9, 0.04], [1.16, 1 - q / 2]); foot(0.15, true); foot(1.16, true, t); return 1.28 },
  }
  const w = draw[ch]()
  return { w, ink: [[T, S.paths], [t, H.paths], [q, Q.paths]] }
}
/** Front faces only along centre-lines, mitred at the bends: a few centimetres of depth would not be seen on these signs. */
function flat(p: Part, paths: Pt[][], width: number, place: Place) {
  const o = place(0, 0, 0), q = place(0, 0, 1), hint: V3 = [q[0] - o[0], q[1] - o[1], q[2] - o[2]], dir = (a: Pt, b: Pt): Pt => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  for (const k of paths) {
    const m = k.length, shut = m > 3 && Math.hypot(k[0][0] - k[m - 1][0], k[0][1] - k[m - 1][1]) < 1e-6
    const e = k.map((c, i): [Pt, Pt] => {
      const a = i ? dir(k[i - 1], c) : shut ? dir(k[m - 2], c) : dir(c, k[1]), b = i < m - 1 ? dir(c, k[i + 1]) : shut ? dir(c, k[1]) : a
      const n: Pt = [-(a[1] + b[1]), a[0] + b[0]], l = Math.hypot(n[0], n[1]) || 1, h = Math.min(2, 2 / l) * (width / 2)
      return [[c[0] + (n[0] / l) * h, c[1] + (n[1] / l) * h], [c[0] - (n[0] / l) * h, c[1] - (n[1] / l) * h]]
    })
    for (let i = 0; i + 1 < m; i++) quad(p, [e[i][1], e[i + 1][1], e[i + 1][0], e[i][0]].map(([u, v]) => place(u, v, 0)), hint)
  }
}
/** Letter a line of capitals from u0 to u1 with the baseline at v0, `at` metres off the sign. */
export function word(p: Part, text: string, f: Face, u0: number, u1: number, v0: number, cap: number, place: Place, at: number, n: number, gap = 0.04) {
  const out: [number, Pt[][]][] = []
  let x = 0
  for (const ch of text) { if (ch === ' ') { x += 0.38; continue } const g = capital(ch, f, n); for (const [w, ps] of g.ink) out.push([w, ps.map((r) => r.map(([u, v]): Pt => [u + x, v]))]); x += g.w + gap }
  const k = (u1 - u0) / (x - gap), put: Place = (u, v, w) => place(u0 + u * k, v0 + v * cap, at + w)
  for (const [w, ps] of out) if (ps.length) flat(p, ps, w, put)
}

async function build(D: boolean) {
  const stone = new Part(), blue = new Part(), brick = new Part(), win = new Part(), turf = new Part(), neon = new Part()
  const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]
  const UPZ: V3 = [0, 0, 1]
  /** A strip between two lines, each at its own height. */
  const strip = (p: Part, a: XY[], za: number, b: XY[], zb: number, hint: V3 | null = UPZ) => {
    for (let i = 0; i + 1 < a.length; i++) quad(p, [v3(a[i], za), v3(a[i + 1], za), v3(b[i + 1], zb), v3(b[i], zb)], hint ?? [b[i][0] - a[i][0], b[i][1] - a[i][1], 0])
  }
  const logo = (ink: Part, ground: Part, place: Place, h: number, u: number, v: number, w: number) => {
    const at = (q: XY, k: number) => place(u + q[0] * h, v + q[1] * h, w + k), o = at([0, 0], 0), n = at([0, 0], 1), hint: V3 = [n[0] - o[0], n[1] - o[1], n[2] - o[2]]
    // the outline is concave only at the stem's two flares, so it is a fan from inside the bowl
    const c: XY = [0.3, 0.5]
    D_OUT.forEach((q, i) => { const r = D_OUT[(i + 1) % D_OUT.length]; quad(ink, [at(c, 0), at(q, 0), at(r, 0), at(r, 0)], hint) })
    for (let i = 1; i + 1 < D_IN.length; i++) quad(ground, [at(D_IN[0], 0.05), at(D_IN[i], 0.05), at(D_IN[i + 1], 0.05), at(D_IN[i + 1], 0.05)], hint)
  }

  // ---- the horseshoe
  const chain: { p: XY; z: number }[] = [] // the field wall's line and the height of the first row behind it
  for (const s of STANDS) {
    const n = s.n[D ? 0 : 1] * (s.blue || !s.low ? 2 : 1), F = sample(s.f, n), B = sample(s.b, n)
    // The cut-back blocks keep their neighbours' rake, so their front row has its bench tops about 5.2 up (P3: a wall three people high).
    const zf = F.map((p, i) => (s.low ? Math.max(5.2, s.zb - 0.315 * Math.hypot(p[0] - B[i][0], p[1] - B[i][1])) : WALL))
    const at = (i: number, t: number, z = zf[i] + (s.zb - zf[i]) * t): V3 => v3(mix(F[i], B[i], t), z)
    const seat = s.blue ? blue : stone, rows = D ? 15 : 0
    for (let i = 0; i < n; i++) {
      const front: V3 = [F[i][0] - B[i][0], F[i][1] - B[i][1], 0]
      if (!rows) { quad(seat, [at(i, 0), at(i + 1, 0), at(i + 1, 1), at(i, 1)], [front[0], front[1], 60]); continue }
      for (let k = 0; k < rows; k++) {
        const a = k / rows, b = (k + 1) / rows, z = (j: number, t: number) => zf[j] + (s.zb - zf[j]) * t
        quad(seat, [at(i, a, z(i, a)), at(i + 1, a, z(i + 1, a)), at(i + 1, a, z(i + 1, b)), at(i, a, z(i, b))], front)
        quad(seat, [at(i, a, z(i, b)), at(i + 1, a, z(i + 1, b)), at(i + 1, b, z(i + 1, b)), at(i, b, z(i, b))], UPZ)
      }
    }
    // Aisles: one to a block, up every second section line.
    for (let i = 0; i <= n; i += s.low ? 1 : 2) {
      if (!s.blue && !D) continue
      const L = Math.hypot(B[i][0] - F[i][0], B[i][1] - F[i][1]), w = D ? 0.6 : 0.8, m: XY = [(-(B[i][1] - F[i][1]) / L) * w, ((B[i][0] - F[i][0]) / L) * w], up = D ? (s.zb - zf[i]) / 15 + (i % n ? 0.08 : 0.3) : 0.15
      const S = (t: number, k: number): V3 => { const p = at(i, t); return [p[0] + m[0] * k, p[1] + m[1] * k, p[2] + up] }
      quad(stone, [S(0, -1), S(0, 1), S(1, 1), S(1, -1)], [F[i][0] - B[i][0], F[i][1] - B[i][1], 60])
    }
    // Both ends closed down to the ground; where the next block carries on they are hidden.
    for (const [i, j] of [[0, 1], [n, n - 1]]) quad(brick, [v3(F[i], 0), v3(B[i], 0), at(i, 1), at(i, 0)], [F[i][0] - F[j][0] + B[i][0] - B[j][0], F[i][1] - F[j][1] + B[i][1] - B[j][1], 0])
    F.forEach((p, i) => chain.push({ p, z: zf[i] }))
  }
  // The brick field wall with its pale cap, notches and all.
  for (let i = 0; i + 1 < chain.length; i++) {
    const a = chain[i], b = chain[i + 1], L = Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1])
    if (L < 0.2) continue
    const n: V3 = [(b.p[1] - a.p[1]) / L, -(b.p[0] - a.p[0]) / L, 0], o = (p: XY): XY => [p[0] + n[0] * 0.35, p[1] + n[1] * 0.35], h = 0.25, c = D ? 0.3 : 0.4
    const q = (p: Part, z0: (e: typeof a) => number, z1: (e: typeof a) => number) => quad(p, [v3(o(a.p), z0(a)), v3(o(b.p), z0(b)), v3(o(b.p), z1(b)), v3(o(a.p), z1(a))], n)
    q(brick, () => 0, (e) => e.z + h - c); q(stone, (e) => e.z + h - c, (e) => e.z + h)
    quad(stone, [v3(o(a.p), a.z + h), v3(o(b.p), b.z + h), v3(b.p, b.z + h), v3(a.p, a.z + h)], UPZ)
    quad(stone, [v3(a.p, a.z), v3(b.p, b.z), v3(b.p, b.z + h), v3(a.p, a.z + h)], [-n[0], -n[1], 0])
  }

  // ---- the rim: a walk behind the top row, the parapet, gate posts
  const rim = (l: XY[], walk: XY[] | null, z: number) => {
    const o = off(l, -0.5)
    if (walk) strip(stone, walk, z, l, z)
    wall(stone, l, z - 0.3, () => 15.9, 1); wall(stone, o, 9, () => 15.9, -1); strip(stone, l, 15.9, o, 15.9)
    for (const i of [0, l.length - 1]) { const j = i ? i - 1 : 1; quad(stone, [v3(l[i], 9), v3(o[i], 9), v3(o[i], 15.9), v3(l[i], 15.9)], [l[i][0] - l[j][0], l[i][1] - l[j][1], 0]) }
  }
  const nw = sample(between(0, 4), 4), ne = sample(between(14, 17), 4), east = sample(between(17, 26), D ? 18 : 12), se = sample(between(26, 29), 2)
  for (const l of [nw, ne, east, se]) rim(l, inside(l), 14)
  const north = between(4, 14)
  rim(north, null, 13.6)
  const west: XY[] = [[-13.8, -91.2], [-20, -84.3], [-25.7, -77], [-33.9, -64]]
  rim(west, null, RIM)
  // Under the club deck the walk carries on level to the tower.
  { const f = off(sample([[-33.9, -64], ...DECK.slice(1, -1), [-47.2, 25.7]], 10), 0.9), b = sample(TF, 10); strip(stone, f, RIM, b, RIM); wall(stone, f, 12.8, () => RIM, 1) }
  quad(stone, [v3([-46, 25.7], RIM), v3([-49, 38.3], RIM), v3([-53.4, 38.5], RIM), v3([-55.2, 25.7], RIM)], UPZ)
  quad(stone, [v3([-46, 25.7], 12.8), v3([-49, 38.3], 12.8), v3([-49, 38.3], RIM), v3([-46, 25.7], RIM)], [1, 0, 0])
  if (D) {
    // A pair of brick posts with a blue sign over them at every gate.
    const gate = (p: XY, q: XY) => {
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]), u: V3 = [(q[0] - p[0]) / L, (q[1] - p[1]) / L, 0], n: V3 = [-u[1], u[0], 0], ax: [V3, V3, V3] = [u, n, UPZ]
      for (const k of [-1.7, 1.7]) box(brick, [p[0] + u[0] * k + n[0] * 0.25, p[1] + u[1] * k + n[1] * 0.25, 15.5], ax, [0.45, 0.5, 1.6])
      box(blue, [p[0] + n[0] * 0.25, p[1] + n[1] * 0.25, 17.9], ax, [2.1, 0.15, 0.45], true)
      for (const k of [-1.7, 1.7]) box(stone, [p[0] + u[0] * k + n[0] * 0.25, p[1] + u[1] * k + n[1] * 0.25, 17.3], ax, [0.08, 0.08, 0.3])
    }
    for (const l of [nw, ne]) for (const i of [0, 2]) gate(l[i], l[i + 1])
    for (let i = 0; i < east.length - 1; i += 2) gate(east[i], east[i + 1])
    gate(se[0], se[1])
    for (const l of [nw, ne, east, se]) railing(stone, sample(off(inside(l), 0.2), Math.ceil(l.length / 2)), () => 14, 6, 1)
  }

  // ---- the north terraces: two lawns of turf between white walls, stairs across them
  {
    const up = sample(T2, 7), lo = sample(T1, 7), out = sample(north, 14)
    // the upper lawn, from its wall out to the rim, and the lower one
    for (let i = 0; i < 7; i++) {
      const [a, b] = [v3(up[i], 13.7), v3(up[i + 1], 13.7)]
      quad(turf, [a, b, v3(out[2 * i + 1], 13.7), v3(out[2 * i], 13.7)], UPZ); quad(turf, [b, v3(out[2 * i + 2], 13.7), v3(out[2 * i + 1], 13.7), v3(out[2 * i + 1], 13.7)], UPZ)
      quad(turf, [v3(lo[i], 11.6), v3(lo[i + 1], 11.6), v3(up[i + 1], 11.6), v3(up[i], 11.6)], UPZ)
    }
    for (const [l, z0, z1] of [[up, 11.6, 14.3], [lo, 9.6, 12.2]] as const) {
      const c = off(l, 0.4)
      wall(stone, c, z0, () => z1, 1); wall(stone, l, z0, () => z1, -1); strip(stone, c, z1, l, z1)
    }
    for (const d of [-1, 1]) {
      const e = d < 0 ? [up[0], out[0]] : [up[7], out[14]], g = d < 0 ? [lo[0], up[0]] : [lo[7], up[7]]
      for (const [[p, q], z0, z1] of [[e, 8, 14.3], [g, 6, 12.2]] as [XY[], number, number][]) {
        const L = Math.hypot(q[0] - p[0], q[1] - p[1]), s: V3 = [((q[1] - p[1]) / L) * d, (-(q[0] - p[0]) / L) * d, 0], P = (r: XY): XY => [r[0] + s[0] * 0.3, r[1] + s[1] * 0.3]
        quad(stone, [v3(P(p), z0), v3(P(q), z0), v3(P(q), z1), v3(P(p), z1)], s); quad(stone, [v3(p, z0), v3(q, z0), v3(q, z1), v3(p, z1)], [-s[0], -s[1], 0])
        quad(stone, [v3(P(p), z1), v3(P(q), z1), v3(q, z1), v3(p, z1)], UPZ)
      }
    }
    if (D) for (const [a, b] of [[[-31.3, 80.5], [-22.9, 72.8]], [[-5, 98.3], [-0.9, 87.3]], [[11.2, 100.6], [12.6, 90.2]], [[42.4, 98.8], [38.6, 87.5]]] as [XY, XY][]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], n: V3 = [-u[1], u[0], 0], w = 1.1
      for (let k = 0; k < 6; k++) { const t = (k + 0.5) / 6, m = mix(a, b, t); box(stone, [m[0], m[1], 14.6 - t * 2.7], [u, n, UPZ], [L / 12, w, 0.24]) }
      for (const s of [-w, w]) quad(stone, [[a[0] + n[0] * s, a[1] + n[1] * s, 15.6], [b[0] + n[0] * s, b[1] + n[1] * s, 12.8], [b[0] + n[0] * s, b[1] + n[1] * s, 13], [a[0] + n[0] * s, a[1] + n[1] * s, 15.8]], [n[0] * s, n[1] * s, 0])
    }
    // the booth on the north rim, its small scoreboard above
    const n: V3 = [0.175, -0.985, 0], u: V3 = [0.985, 0.175, 0], c: XY = [2.1, 103.6]
    box(stone, [c[0], c[1], 14.6], [u, n, UPZ], [4.5, 1.7, 2.6]); box(stone, [c[0] + n[0] * 0.4, c[1] + n[1] * 0.4, 17.4], [u, n, UPZ], [4.8, 2.3, 0.2], true)
    box(blue, [c[0], c[1], 20.2], [u, n, UPZ], [3.2, 0.3, 1.5], true); for (const k of [-2, 2]) box(stone, [c[0] + u[0] * k, c[1] + u[1] * k, 18.1], [u, n, UPZ], [0.15, 0.15, 0.6])
    if (D) { panelOn(win, c, u, n, 1.7, -3.8, 3.8, 15.6, 16.8); lettering('BROOKS FIELD', (x, z, w): V3 => [c[0] + u[0] * x + n[0] * (0.33 + w), c[1] + u[1] * x + n[1] * (0.33 + w), z], -2.6, 2.6, 20.95, 0.5) }
  }
  function panelOn(p: Part, c: XY, u: V3, n: V3, d: number, s0: number, s1: number, z0: number, z1: number) {
    const P = (s: number, z: number): V3 => [c[0] + u[0] * s + n[0] * (d + 0.05), c[1] + u[1] * s + n[1] * (d + 0.05), z]
    quad(p, [P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1)], n)
  }
  function lettering(t: string, place: Place, u0: number, u1: number, v0: number, cap: number, ink = neon) {
    const face: Face = { stem: 0.27, thin: 0.15, serif: 0.11, over: 0.05 }
    word(ink, t, face, u0, u1, v0, cap, place, 0.04, D ? 5 : 3)
  }

  // ---- the Blue Devil Tower
  {
    const N = D ? 18 : 9, front = sample(TF, N), z = [RIM, 23.4, 27.7, 33.2, 38.2]
    const W: XY[] = [[-71.9, 25.7], [-74.5, 14], [-74, -8], [-67.5, -36.5], [-64.3, -41], [-55, -68.5], [-44.7, -69.5]] // the high roof's west edge
    // Body: plain ends and back; the glazed front hangs on it.
    const body: XY[] = [...front, ...W]
    prism(body, 8, z[4], stone, null)
    // The eave: a thin roof standing well out over the glass.
    const eave = [...off(front, 1.8), ...W], cc = [...eave]
    prism(cc, 38.2, 38.7, stone, stone); strip(stone, front, 38.2, off(front, 1.8), 38.2, [0, 0, -1])
    // Three storeys of glass between pale bands; the lowest is set back behind the club seats.
    const glass = off(front, 0.12)
    for (const [z0, z1] of [[23.6, 27.1], [28.5, 32.6], [34, 38.1]]) for (let i = 0; i < N; i++) {
      const L = Math.hypot(glass[i + 1][0] - glass[i][0], glass[i + 1][1] - glass[i][1])
      panel(win, glass[i], glass[i + 1], 0, L, z0, z1, 0)
    }
    if (D) for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) {
      const p = mix(front[i], front[i + 1], k / 3), q = front[i + 1], L = Math.hypot(q[0] - front[i][0], q[1] - front[i][1]), u: V3 = [(q[0] - front[i][0]) / L, (q[1] - front[i][1]) / L, 0], n: V3 = [u[1], -u[0], 0]
      for (const [z0, z1] of [[28.5, 32.6], [34, 38.1]]) box(stone, [p[0] + n[0] * 0.2, p[1] + n[1] * 0.2, (z0 + z1) / 2], [u, n, UPZ], [0.09, 0.16, (z1 - z0) / 2], true)
    }
    // Sunshade ledges along the floors.
    for (const s of D ? [27.9, 33.3] : []) { const a = off(front, 0.1), b = off(front, 1.3); strip(stone, a, s + 0.12, b, s + 0.12); strip(stone, a, s, b, s, [0, 0, -1]); wall(stone, b, s, () => s + 0.12, 1) }
    // The glass turns both corners.
    for (const [a, b, north] of [[front[N], W[0], true], [W[6], front[0], false]] as [XY, XY, boolean][]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (const [z0, z1] of [[23.6, 27.1], [28.5, 32.6], [34, 38.1]]) panel(win, a, b, north ? 0.1 : L - 5, north ? 5 : L - 0.1, z0, z1, 0.06)
    }

    // The club deck, cantilevered over the top rows: seats, front parapet, sloping soffit.
    const edge = sample(DECK, N), inr = off(edge, -0.4)
    for (let k = 0, m = D ? 5 : 1; k < m; k++) {
      const a = edge.map((p, i) => mix(inr[i], front[i], k / m)), b = edge.map((p, i) => mix(inr[i], front[i], (k + 1) / m)), h0 = 21 + (2.5 * k) / m, h1 = 21 + (2.5 * (k + 1)) / m
      if (D) { for (let i = 0; i < N; i++) quad(stone, [v3(a[i], h0), v3(a[i + 1], h0), v3(a[i + 1], h1), v3(a[i], h1)], [a[i][0] - b[i][0], a[i][1] - b[i][1], 0]); strip(blue, a, h1, b, h1) } else strip(blue, a, 21, b, 23.5)
    }
    wall(stone, edge, 19.3, () => 22, 1); wall(stone, inr, 21, () => 22, -1); strip(stone, edge, 22, inr, 22)
    strip(stone, edge, 19.3, front, 17.6, [0, 0, -1])
    for (const i of [0, N]) { const j = i ? N - 1 : 1; quad(stone, [v3(edge[i], 19.3), v3(front[i], 17.6), v3(front[i], 24.3), v3(edge[i], 22)], [edge[i][0] - edge[j][0], edge[i][1] - edge[j][1], 0]) }
    if (D) railing(stone, sample(DECK, 9), () => 22, 5, 0.7)
    // Piers holding it, and the dark open concourse behind them.
    for (let i = 1; i < N; i += 2) { const p = mix(front[i], edge[i], 0.72); block(stone, p[0] - 0.55, p[1] - 0.55, p[0] + 0.55, p[1] + 0.55, 13, 19.4) }
    for (let i = 0; i < N; i++) if (i % 3 !== 2) { const L = Math.hypot(front[i + 1][0] - front[i][0], front[i + 1][1] - front[i][1]); panel(win, front[i], front[i + 1], 0, L, RIM, 17.4, 0.08) }

    // Roof: the big box in the middle, its canopy toward the field, light racks either side.
    prism([[-73, -11], [-67.5, -36.5], [-52.5, -32], [-57, -10.5]], 38.7, 43, stone, stone)
    const can: XY[] = [[-54.3, -12.7], [-52, -31], [-45.2, -29.7], [-49.4, -12.7]]
    prism(can, 42.2, 42.6, stone, stone); quad(stone, can.map((p) => v3(p, 42.2)), [0, 0, -1])
    for (const p of [[-50.3, -13.4], [-49, -21], [-46.6, -29.2]] as XY[]) block(stone, p[0] - 0.15, p[1] - 0.15, p[0] + 0.15, p[1] + 0.15, 38.7, 42.2)
    if (D) railing(stone, [[-49.6, -13], [-47.6, -21.5], [-45.6, -29.6]], () => 38.7, 4, 1.1)
    for (const [y0, y1] of [[-57, -31.5], [-10.5, 23]]) {
      const ys = off(TF, 0.6), on = (y: number): XY => { for (let i = 1; i < ys.length; i++) if (ys[i][1] >= y) return mix(ys[i - 1], ys[i], (y - ys[i - 1][1]) / (ys[i][1] - ys[i - 1][1])); return ys[ys.length - 1] }
      const m = D ? 5 : 2, pts = Array.from({ length: m + 1 }, (_, i) => on(y0 + ((y1 - y0) * i) / m))
      for (let i = 0; i < m; i++) {
        const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], n: V3 = [u[1], -u[0], 0], c = mix(a, b, 0.5), ax: [V3, V3, V3] = [u, n, UPZ]
        for (const h of D ? [40.2, 41.6] : [41.3]) box(stone, [c[0], c[1], h], ax, [L / 2, 0.1, D ? 0.12 : 0.35], true)
        if (D) for (let k = 0; k < 6; k++) { const q = mix(a, b, (k + 0.5) / 6); box(stone, [q[0] + n[0] * 0.25, q[1] + n[1] * 0.25, 42.3], ax, [0.36, 0.22, 0.42], true); quad(neon, ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([s, t]): V3 => [q[0] + n[0] * 0.5 + u[0] * 0.3 * s, q[1] + n[1] * 0.5 + u[1] * 0.3 * s, 42.3 + 0.35 * t]), n) }
        else { box(stone, [c[0], c[1], 42.3], ax, [L / 2, 0.2, 0.5], true); quad(neon, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]): V3 => [c[0] + n[0] * 0.26 + (u[0] * s * L) / 2, c[1] + n[1] * 0.26 + (u[1] * s * L) / 2, 42.3 + 0.38 * t]), n) }
      }
      for (const p of pts) block(stone, p[0] - 0.14, p[1] - 0.14, p[0] + 0.14, p[1] + 0.14, 38.7, 42)
    }

    // The west side: curved metal wings, and brick blocks either side of the glazed entrance.
    const wing = (o: XY[], i: XY[]) => { prism([...o, ...[...i].reverse()], 8, 15.5, brick, null); prism([...o, ...[...i].reverse()], 15.5, 32.5, stone, stone) }
    const WN: XY[] = [[-82.3, -10.2], [-83.4, -0.6], [-84.1, 16.2]], WS: XY[] = [[-59.3, -77.5], [-64.9, -67], [-68.7, -58.7], [-72.2, -50.1], [-75.6, -40.2]]
    wing(WN, [[-73.5, -10.2], [-73.8, -0.6], [-74.2, 16.2]]); wing(WS, [[-44.7, -69.5], [-54.5, -68], [-58, -58.7], [-61.2, -50.1], [-64.8, -40.2]])
    if (D) for (const l of [WN, WS]) for (const h of [18.6, 21.8, 25, 28.2]) for (let i = 0; i + 1 < l.length; i++) { const L = Math.hypot(l[i + 1][0] - l[i][0], l[i + 1][1] - l[i][1]); panel(win, l[i + 1], l[i], 0, L, h, h + 0.12, 0.05) }
    // walking north to south with the outside on the right
    const E0: XY = [-82.3, -10.2], E1: XY = [-75.6, -40.2], EL = Math.hypot(E1[0] - E0[0], E1[1] - E0[1]), eu: XY = [(E1[0] - E0[0]) / EL, (E1[1] - E0[1]) / EL], en: XY = [eu[1], -eu[0]]
    const Q = (s: number, d: number): XY => [E0[0] + eu[0] * s + en[0] * d, E0[1] + eu[1] * s + en[1] * d]
    const lump = (s0: number, s1: number, d0: number, d1: number, z0: number, z1: number, side: Part, top: Part | null = side) => prism([Q(s0, d0), Q(s1, d0), Q(s1, d1), Q(s0, d1)], z0, z1, side, top)
    lump(-0.4, 10, -12, 1.2, 8, 36, brick, null); lump(-0.6, 10.2, -12, 1.4, 36, 37, stone)
    lump(20, 31.1, -12, 1.2, 8, 38.3, brick, null); lump(19.8, 31.3, -12, 1.4, 38.3, 39.5, stone)
    lump(10, 20, -10, -1, 8, 36, stone)
    const g = (p: Part, s0: number, s1: number, z0: number, z1: number, d: number) => panel(p, Q(0, d), Q(EL, d), s0, s1, z0, z1, 0.05)
    g(win, 10, 20, 22.6, 35.6, -1); g(win, 11, 19, 18.1, 21.6, -1)
    if (D) { for (let k = 1; k < 9; k++) g(stone, 10, 20, 22.6 + k * 1.44, 22.72 + k * 1.44, -0.94); for (const s of [12.6, 15, 17.4]) g(stone, s - 0.07, s + 0.07, 18.1, 21.6, -0.94) }
    lump(14.8, 15.2, -1, -0.5, 25, 36.4, stone)
    lump(8.4, 21.6, -1, 4.4, 21.9, 22.5, stone); { const c = [Q(8.4, -1), Q(21.6, -1), Q(21.6, 4.4), Q(8.4, 4.4)]; quad(stone, c.map((p) => v3(p, 21.9)), [0, 0, -1]) }
    for (const s of [5.2, 24.6]) {
      g(stone, s - 1.7, s + 1.7, 22, 35.4, 1.21); g(blue, s - 1.45, s + 1.45, 22, 35.4, 1.26)
      const pl: Place = (u, v, w) => { const p = Q(u, 1.36 + w); return [p[0], p[1], v] }
      logo(stone, blue, pl, 2, s - 0.8, 28, 0)
    }
    if (D) lettering('BLUE DEVIL TOWER', (u, v, w) => { const p = Q(u, 4.2 + w); return [p[0], p[1], v] }, 11, 19, 22.5, 0.75, stone)
    // the footbridge from the drive to the door
    { const b: XY[] = [Q(11, -1), Q(19.8, -1), [-92, -34.6], [-92, -27.3]]; prism([b[0], b[3], b[2], b[1]], 17.5, 18.2, stone, stone); quad(stone, b.map((p) => v3(p, 17.5)), [0, 0, -1]); if (D) for (const l of [[b[0], b[3]], [b[1], b[2]]]) railing(stone, l, () => 18.2, 3, 1.1) }
    // the brick stair tower at the north-west corner
    const st: XY[] = [[-80, 15.8], [-71, 15.8], [-71, 26.2], [-80, 26.2]]
    prism(st, 8, 36, brick, null); prism(st.map(([x, y]) => [x + (x < -75 ? -0.2 : 0.2), y + (y < 20 ? -0.2 : 0.2)] as XY), 36, 37, stone, stone)
    panel(win, st[3], st[0], 0.4, 2.4, 18, 34.8, 0.05); panel(win, st[3], st[0], 8, 10, 32.6, 34.8, 0.05); panel(win, st[2], st[3], 3.4, 5.6, 18, 34.8, 0.05)
  }

  // ---- the south stair tower at the end of the west stand, brick with a pale slab up its side
  { const s: XY[] = [[-4.3, -93.3], [3.6, -86.1], [0.2, -82.4], [-7.7, -89.6]]; prism(s, 0, 20, brick, null); prism(s, 20, 21, stone, stone); panel(stone, s[1], s[2], 1.6, 3.6, 3, 20, 0.06) }

  // ---- the video board across the open end; s runs from its east end, w out toward the field
  {
    const A: XY = [62.8, -82.2], B: XY = [32.8, -89.3], L = Math.hypot(B[0] - A[0], B[1] - A[1]), u: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n: XY = [u[1], -u[0]]
    const Q = (s: number, d: number): XY => [A[0] + u[0] * s + n[0] * d, A[1] + u[1] * s + n[1] * d]
    const lump = (s0: number, s1: number, d0: number, d1: number, z0: number, z1: number, side: Part, top: Part | null = side) => prism([Q(s0, d0), Q(s1, d0), Q(s1, d1), Q(s0, d1)], z0, z1, side, top)
    const g = (p: Part, s0: number, s1: number, z0: number, z1: number, d = 0.05) => panel(p, A, B, s0, s1, z0, z1, d)
    for (const [s0, s1] of [[2, 6], [7.6, 9.6], [20.4, 22.6], [24.4, 29]]) lump(s0, s1, -3, -0.2, 0, 6.4, brick, null)
    lump(9.6, 20.4, -2.6, -0.9, 0, 6.4, stone, null)
    lump(0, L, -3.2, 0, 6.4, 25.4, stone, null); lump(-0.2, L + 0.2, -3.4, 0.25, 25.4, 25.7, stone); quad(stone, [Q(0, 0), Q(L, 0), Q(L, -3.2), Q(0, -3.2)].map((p) => v3(p, 6.4)), [0, 0, -1])
    // Blue bands wrap the ends; the published 13 x 23 m screen between them.
    for (const [z0, z1] of [[6.5, 8.4], [23.4, 25.3]]) lump(-0.12, L + 0.12, -3.3, 0.12, z0, z1, blue, stone)
    g(blue, 0, 3.4, 21.7, 23.2); g(blue, 25.8, L, 21.7, 23.2); g(win, 10.4, 18, 21.7, 23.2)
    g(neon, 2.9, 25.9, 8.55, 21.5, 0.1)
    if (D) for (let k = 0; k < 9; k++) { const h = 8.9 + k * 1.38; for (const [s0, s1] of [[0.1, 2.8], [26.1, L - 0.1]]) g(win, s0, s1, h, h + 1.22) }
    const pl: Place = (s, v, w) => { const p = Q(s, 0.14 + w); return [p[0], p[1], v] }
    lettering('BROOKS FIELD', pl, 8.2, 20.6, 23.65, 1.4); lettering('WALLACE WADE STADIUM', pl, 3.6, 24.9, 6.75, 1.4)
    logo(neon, blue, pl, 1.6, 0.9, 23.55, 0.04); logo(neon, blue, pl, 1.6, 27.4, 23.55, 0.04)
  }

  // ---- three floodlight masts outside the east rim
  for (const [p, top] of [[[117.5, 30], 43], [[125, -74], 45], [[82, 105], 43]] as [XY, number][]) {
    const m = D ? 8 : 5, ring = (r: number, z: number): V3[] => Array.from({ length: m }, (_, i) => [p[0] + r * Math.cos((i / m) * 2 * Math.PI), p[1] + r * Math.sin((i / m) * 2 * Math.PI), z])
    stone.loft([ring(0.55, 4), ring(0.3, top - 0.3)])
    const L = Math.hypot(28 - p[0], -3 - p[1]), f: V3 = [(28 - p[0]) / L, (-3 - p[1]) / L, 0], s: V3 = [-f[1], f[0], 0], ax: [V3, V3, V3] = [s, f, UPZ]
    for (let r = 0, k = D ? 4 : 1; r < k; r++) {
      const h = D ? top - 0.6 - r * 1.15 : top - 2.2, hh = D ? 0.36 : 2
      box(stone, [p[0] + f[0] * 0.5, p[1] + f[1] * 0.5, h], ax, [2.6, 0.18, hh], true)
      if (!D) quad(neon, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]): V3 => [p[0] + f[0] * 0.75 + s[0] * 2.4 * a, p[1] + f[1] * 0.75 + s[1] * 2.4 * a, h + b * 1.8]), f)
      else for (let c = 0; c < 6; c++) { const a = -2.6 + (5.2 * (c + 0.5)) / 6; quad(neon, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]): V3 => [p[0] + f[0] * 0.72 + s[0] * (a + i * 0.32), p[1] + f[1] * 0.72 + s[1] * (a + i * 0.32), h + j * 0.28]), f) }
    }
  }

  await writeLod('dur-wallace-wade', 'Wallace Wade Stadium', [
    { part: stone, material: finish('ww-concrete', 0xddd6ca) },
    { part: blue, material: finish('ww-blue', 0x3a59a6) },
    { part: brick, material: finish('ww-brick', 0xb08a6e) },
    { part: win, material: PALETTE.window },
    { part: turf, material: finish('ww-turf', 0x739b6c) },
    { part: neon, material: finish('neon-ww-board', 0xe3eaf2) },
  ], {}, D)
}

if (import.meta.main) { await build(false); await build(true) }
