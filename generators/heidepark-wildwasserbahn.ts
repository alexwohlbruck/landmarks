/**
 * Wildwasserbahn, the log flume of Heide Park, Soltau: procedural, CC0-1.0.
 * bun generators/heidepark-wildwasserbahn.ts
 * Writes models/heidepark-wildwasserbahn.glb and
 * models/heidepark-wildwasserbahn.detail.glb.
 *
 * One closed trough, in ride order: the shingled station; a low trough round
 * the pond; the first lift, up into the half-timbered boathouse of 1981 and
 * through its loft; an S along the terrace behind it; a small drop beside a
 * board screen; a loop through the wood; the second lift, over the garden
 * railway; the big drop over the first lift's foot; the splash channel; and
 * the brick-walled bend back to the station.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at ANCHOR. y = 0 is 73.0 m NHN, the ponds and
 * the lowest ground under the ride; the terrace is 5 to 6 m higher, so the
 * troughs there run down into it.
 *
 * Sources
 * - OpenStreetMap (ODbL): channel way/28393423, lift way/28862509, station
 *   way/129229969, boathouse way/129229961,
 *   board housing over the garden railway way/1422513546. The channel's trace is up to 5 m
 *   off and was redrawn.
 * - LGLN (2017), DOM1 and DGM1, flown 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : rim heights of both lifts
 *   and the drop, every roof's ridge, eaves and pitch, the ground.
 * - LGLN (2026), DOP20 aerial of 2026-05-02, and the one of 2024-09-06, CC BY
 *   4.0: the trough's line and width, the walkways, roofs and colours, and
 *   that all of it still stands.
 *
 * Photos (Wikimedia Commons), all evidence
 * - "Heide Park Resort , Soltau. - panoramio (64).jpg", "(52)", "(51)", Sami
 *   The Jaguar, CC BY 3.0, 26 June 2011: the whole ride from the tower in the
 *   east; the lifts and their posts, the drop, the boathouse's front, the
 *   station roof.
 *
 * Measured: plan and width of the trough where no tree covers it, rim heights
 * of the lifts and the drop, the station and the boathouse roofs.
 * Estimated: the trough's depth (0.9 m), its line under the trees at
 * (-147,-198), (-196,-233), (-186,-245) and (-176,-258), its rim there (1.5 m
 * over the ground, so the map's smoother terrain doesn't cover it), the number and place of the posts, the walls under the
 * station's eaves, the height of the board screen.
 * Left out: water, ponds and banks, the garden railway and its bridges, the
 * monorail, the plaza's parasols, boats, chains and lettering.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { add, mul, dot, unit, poly, tube, slab, walls, toLonLat, type P2 } from './heidepark-krake'

const DATUM = 73.0
const ANCHOR: P2 = [-178, -199]

const TURQUOISE = finish('trough', 0x86cbc3, 0.6)
const TIMBER = finish('timber', 0x4b3c33)
const SHINGLE = finish('shingles', 0x8d8881)
const TILE = finish('tile', 0xb8674c)
const WHITE = finish('white', 0xe6e3da)

// -------------------------------------------------------- the trough ----
/** x, y, rim (NHN), inner width, ground (NHN); `k` starts a new kind. */
type K = 'grade' | 'air' | 'splash'
type Row = [number, number, number, number, number, K?]
const LINE: Row[] = [
  // station, south end, and the low bend round the pond
  [-138.8, -186, 75.4, 1.9, 74.3, 'grade'], [-139, -190.5, 75.3, 1.9, 74.3], [-140.6, -194.8, 75.2, 1.9, 74], [-144.4, -197.4, 75.2, 1.9, 74], [-149, -198.6, 75.1, 1.9, 73.6],
  [-152.6, -201.2, 75.1, 1.9, 73.6], [-153.7, -205.5, 75.1, 1.9, 73.5], [-153.1, -210, 75.05, 1.9, 73.5], [-153.3, -214, 75.05, 1.9, 73.4], [-155.6, -217, 75.0, 1.9, 73.4],
  [-159.5, -218.2, 75.0, 1.9, 73.4], [-165, -218.1, 75.0, 1.9, 73.4], [-169, -216.6, 75.0, 1.8, 73.4], [-172.2, -213.6, 75.05, 1.7, 73.4],
  // first lift
  [-174.6, -210, 75.15, 1.4, 73.4, 'air'], [-176.6, -206, 75.8, 1.3, 73.2], [-179.5, -200, 77.95, 1.3, 73.2], [-182.3, -194, 80.1, 1.3, 73.2], [-183.4, -191.6, 80.55, 1.3, 73.2],
  [-184.4, -189.2, 80.5, 1.3, 73.8], [-186.1, -184.8, 79.95, 1.4, 74.2], [-187.8, -180.3, 79.5, 1.8, 76.5],
  // the terrace
  [-188.8, -178.4, 79.45, 1.9, 77.6, 'grade'], [-191, -176.6, 79.4, 1.9, 78], [-194.4, -176.1, 79.4, 1.9, 78.3], [-197.6, -177.6, 79.4, 1.9, 78.4], [-200.2, -181, 79.4, 1.9, 78.5], [-202.6, -183.6, 79.35, 1.9, 78.4],
  [-206, -184.5, 79.35, 1.9, 78.2], [-210.5, -183.6, 79.3, 1.9, 78.2], [-215.6, -181.9, 79.3, 1.9, 78.2], [-219.4, -182.6, 79.3, 1.9, 78.2], [-221.7, -185.6, 79.3, 1.9, 78.2], [-222, -190, 79.25, 1.9, 78.1],
  [-221, -195.5, 79.2, 1.8, 78.3], [-219.7, -200.5, 79.05, 1.6, 78.2],
  // the small drop and the wood
  [-218.3, -205.5, 78.2, 1.4, 76.5], [-216.9, -211, 77.2, 1.4, 75.9], [-215.6, -216.5, 77.35, 1.6, 75.8], [-214.5, -222, 77.3, 1.8, 75.8], [-213.3, -226.6, 77.3, 1.9, 75.6], [-210.8, -230.6, 77.1, 1.9, 75.4],
  [-206, -232.9, 77, 1.9, 74.9], [-200.5, -234.2, 77, 1.9, 74.6], [-196, -233.6, 76.95, 1.9, 75], [-191.6, -231, 76.95, 1.9, 75.4], [-187, -229.2, 76.95, 1.9, 75.2], [-183, -230.5, 76.9, 1.9, 75.3], [-180.6, -233.6, 76.85, 1.9, 75.3],
  [-180.7, -237.2, 76.85, 1.9, 75.3], [-183, -240.8, 76.8, 1.9, 75.2], [-186.4, -244.4, 76.8, 1.9, 75.2], [-188.2, -248.6, 76.75, 1.9, 75.1], [-187.2, -252.8, 76.7, 1.9, 75.1], [-183.8, -256.6, 76.7, 1.9, 75.1],
  [-179.2, -259.1, 76.65, 1.9, 75.1], [-174.8, -258.6, 76.6, 1.9, 75.1], [-172, -255.4, 76.6, 1.8, 75.1], [-170.7, -250, 76.55, 1.6, 75.1], [-169.7, -245, 76.55, 1.4, 75.1],
  // second lift, crest and big drop
  [-169, -241.5, 76.6, 1.3, 75.1, 'air'], [-167.5, -235, 78.1, 1.3, 73.2], [-166.5, -230, 79.85, 1.3, 73], [-165.5, -225, 81.7, 1.3, 73.6], [-164.6, -220, 83.6, 1.3, 73.4], [-164.1, -217, 84.75, 1.3, 73.4], [-163.7, -214.4, 85.4, 1.3, 73.4],
  [-163.3, -211.6, 85.55, 1.3, 73.4], [-162.95, -209.2, 85.05, 1.3, 73.4], [-162.6, -207, 83.9, 1.3, 73.4], [-162.25, -205, 82.35, 1.3, 73.4], [-161.9, -203, 80.45, 1.3, 73.4], [-161.6, -201, 78.75, 1.3, 73.4], [-161.25, -199, 77.45, 1.3, 73.4],
  [-160.9, -196.8, 76.5, 1.4, 73.4], [-160.5, -194.4, 75.85, 1.5, 73.4], [-160.1, -191.6, 75.55, 1.7, 73.4],
  // splash channel
  [-159.4, -187.4, 75.5, 3.4, 73.4, 'splash'], [-157.9, -179.5, 75.5, 3.1, 73.6], [-156.1, -171.4, 75.5, 2.6, 73.8],
  // the walled bend, back to the station
  [-155.6, -168.8, 75.5, 1.9, 73.8, 'grade'], [-154.9, -161.5, 75.55, 1.9, 74], [-155.6, -157.4, 75.55, 1.9, 74], [-157.4, -152.6, 75.6, 1.9, 74], [-158.9, -148, 75.6, 1.9, 74], [-158.8, -143.8, 75.6, 1.9, 74], [-156.8, -140.8, 75.6, 1.9, 74],
  [-153.3, -139.7, 75.6, 1.9, 74], [-149, -140.4, 75.6, 1.9, 74], [-143.6, -142.2, 75.55, 1.9, 74], [-140, -144, 75.55, 1.9, 74], [-138.4, -147.2, 75.5, 1.9, 74], [-138.1, -151, 75.5, 1.9, 74], [-138.1, -156, 75.5, 1.9, 74], [-138.1, -161.3, 75.5, 1.9, 74],
]
interface F { p: V3; t: V3; l: V3; w: number; g: number; k: K }
const at = (f: F, l: number, u: number): V3 => [f.p[0] + f.l[0] * l, f.p[1] + f.l[1] * l, f.p[2] + u]

/** Catmull-Rom through LINE, thinned to `deg` of turn or `max` m. */
function frames(deg: number, max: number): F[] {
  const n = LINE.length, raw: Omit<F, 't' | 'l'>[] = []
  let k: K = 'grade'
  for (let i = 0; i + 1 < n; i++) {
    const R = [LINE[Math.max(0, i - 1)], LINE[i], LINE[i + 1], LINE[Math.min(n - 1, i + 2)]]
    k = LINE[i][5] ?? k
    for (let j = 0; j < 8; j++) {
      const t = j / 8, c = (m: number) => { const [a, b, d, e] = R.map((r) => r[m] as number); return 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t) }
      const lin = (m: number) => (R[1][m] as number) * (1 - t) + (R[2][m] as number) * t
      raw.push({ p: [c(0), c(1), c(2)], w: lin(3), g: lin(4), k })
    }
  }
  const all: F[] = raw.map((r, i) => {
    const t = unit(sub(raw[Math.min(i + 1, raw.length - 1)].p, raw[Math.max(0, i - 1)].p)), h = Math.hypot(t[0], t[1])
    return { ...r, t, l: [-t[1] / h, t[0] / h, 0] }
  })
  const keep = [all[0]]
  for (let i = 1; i < all.length; i++) {
    const a = keep[keep.length - 1], f = all[i]
    if (i === all.length - 1 || f.k !== a.k || Math.hypot(...sub(f.p, a.p)) > max || dot(f.t, a.t) < Math.cos((deg * Math.PI) / 180)) keep.push(f)
  }
  return keep
}
const range = (fs: F[], x0: number, x1: number, y0: number, y1: number, k?: K) => fs.filter((f) => f.p[0] >= x0 && f.p[0] <= x1 && f.p[1] >= y0 && f.p[1] <= y1 && (!k || f.k === k))
const near = (fs: F[], y: number, k: K, x: number) => fs.filter((f) => f.k === k && Math.abs(f.p[0] - x) < 5).reduce((a, b) => (Math.abs(b.p[1] - y) < Math.abs(a.p[1] - y) ? b : a))

const DEPTH = 0.9, SIDE = 0.14
function trough(fs: F[], P: Parts, fine: boolean) {
  const sec = (f: F) => {
    const h = f.w / 2, o = h + SIDE, low = f.k === 'air' ? -DEPTH - 0.45 : f.g - 1.2 - f.p[2]
    return { fl: at(f, h, -DEPTH), fr: at(f, -h, -DEPTH), il: at(f, h, 0), ir: at(f, -h, 0), ol: at(f, o, 0), or: at(f, -o, 0), bl: at(f, o, low), br: at(f, -o, low) }
  }
  const quad = (p: Part, a: V3, b: V3, c: V3, d: V3, na: V3, nd: V3) => { p.tri(a, b, c, undefined, undefined, undefined, [na, na, nd]); p.tri(a, c, d, undefined, undefined, undefined, [na, nd, nd]) }
  for (let i = 0; i + 1 < fs.length; i++) {
    const a = fs[i], b = fs[i + 1]
    const same = { ...b, k: a.k }, A = sec(a), B = sec(same), up: V3 = [0, 0, 1], m = (v: V3) => mul(v, -1)
    const skin = a.k === 'splash' ? P.timber : P.trough
    const nu = (f: F) => unit(cross(f.t, f.l))
    quad(skin, A.fr, A.fl, B.fl, B.fr, nu(a), nu(b))
    quad(skin, A.fl, A.il, B.il, B.fl, m(a.l), m(b.l))
    quad(skin, A.ir, A.fr, B.fr, B.ir, a.l, b.l)
    quad(skin, A.il, A.ol, B.ol, B.il, up, up)
    quad(skin, A.or, A.ir, B.ir, B.or, up, up)
    // A pale fibreglass lip over the dark timber and steel.
    quad(P.timber, A.ol, A.bl, B.bl, B.ol, a.l, b.l)
    quad(P.timber, A.br, A.or, B.or, B.br, m(a.l), m(b.l))
    if (a.k === 'air') quad(P.timber, A.bl, A.br, B.br, B.bl, [0, 0, -1], [0, 0, -1])
    if (a.k !== b.k) for (const [E, s] of [[B, 1], [sec(b), -1]] as const) for (const c of [[E.br, E.or, E.ir, E.fr], [E.bl, E.ol, E.il, E.fl], [E.bl, E.br, E.fr, E.fl]]) poly(P.timber, c, mul(b.t, s))
  }
  if (!fine) return
  // Frames that carry the raised trough, and stakes along the low ones.
  let d = 0
  for (let i = 1; i < fs.length; i++) {
    const a = fs[i - 1], b = fs[i], L = Math.hypot(...sub(b.p, a.p)), step = b.k === 'air' ? 2 : 2.6
    for (let s = step - d; s < L; s += step) {
      const p = add(a.p, mul(sub(b.p, a.p), s / L)), f = { ...a, p }, o = (a.w + ((b.w - a.w) * s) / L) / 2 + SIDE + 0.06
      for (const sg of [1, -1]) {
        const lo = a.k === 'air' ? -DEPTH - 0.55 : a.g - 0.8 - p[2]
        slab(P.timber, at(f, sg * o, (lo - 0.12) / 2), mul(f.l, 0.06), [f.t[0] * 0.09, f.t[1] * 0.09, 0], [0, 0, -(lo + 0.12) / 2], 'd')
      }
    }
    d = (d + L) % step
  }
}

/** A deck beside the trough, `sg` 1 = left of travel, with a handrail. */
function walk(fs: F[], P: Parts, sg: number, o: { w: number; dz: number; rail: boolean; fine: boolean; steps?: boolean }) {
  const q = (f: F, l: number, u: number) => at(f, sg * (f.w / 2 + SIDE + l), u)
  const sec = (f: F) => [q(f, 0, o.dz), q(f, o.w, o.dz), q(f, o.w, o.dz - 0.3), q(f, 0, o.dz - 0.3)]
  for (let i = 0; i + 1 < fs.length; i++) {
    const a = fs[i], b = fs[i + 1], A = sec(a), B = sec(b), n = unit(cross(a.t, a.l)), N = [n, mul(a.l, sg), mul(n, -1), mul(a.l, -sg)]
    for (let j = 0; j < 4; j++) poly(P.timber, [A[j], A[(j + 1) % 4], B[(j + 1) % 4], B[j]], N[j])
    if (o.steps && o.fine) { const L = Math.hypot(...sub(b.p, a.p)), m = Math.max(1, Math.round(L / 0.9)); for (let j = 0; j < m; j++) { const c = mul(add(add(mul(A[0], 1 - j / m), mul(B[0], j / m)), add(mul(A[1], 1 - j / m), mul(B[1], j / m))), 0.5); slab(P.shingle, add(c, [0, 0, 0.07]), mul(a.l, o.w / 2), [a.t[0] * 0.16, a.t[1] * 0.16, 0], [0, 0, 0.07], 'd') } }
    if (!o.rail) continue
    const h = (f: F, u: number) => q(f, o.w - 0.05, o.dz + u)
    if (!o.fine) { const w = 0.09; poly(P.timber, [h(a, 0.85), h(b, 0.85), h(b, 1.1), h(a, 1.1)], a.l); poly(P.timber, [h(a, 0.85), h(b, 0.85), h(b, 1.1), h(a, 1.1)], mul(a.l, -1)); tube(P.timber, [h(a, 0), h(a, 1.1)], [w, w], 3); continue }
    for (const u of [0.55, 1.1]) tube(P.timber, [h(a, u), h(b, u)], [0.055, 0.055], 4)
    const L = Math.hypot(...sub(b.p, a.p)), m = Math.max(1, Math.round(L / 2))
    for (let j = 0; j < m; j++) { const c = add(mul(h(a, 0), 1 - j / m), mul(h(b, 0), j / m)); tube(P.timber, [c, add(c, [0, 0, 1.1])], [0.055, 0.055], 4) }
  }
  for (const [f, s] of [[fs[0], -1], [fs[fs.length - 1], 1]] as const) poly(P.timber, sec(f), mul(f.t, s))
  if (o.rail) { const f = fs[fs.length - 1], a = q(f, o.w - 0.05, o.dz); tube(P.timber, [a, add(a, [0, 0, 1.1])], [0.07, 0.07], 4) }
}

// -------------------------------------------------------- buildings ----
/** A gabled roof as a thin shell: ridge from a to b, each slope down to `h` out and `dz` below. */
export function gable(roof: Part, a: V3, b: V3, sides: { h: number; dz: number }[], th: number, edge: Part, ends = [true, true]) {
  const d = unit(sub(b, a)), l: V3 = [-d[1], d[0], 0]
  sides.forEach((s, i) => {
    const sg = i ? -1 : 1, e = (q: V3): V3 => add(q, [l[0] * sg * s.h, l[1] * sg * s.h, -s.dz]), dn = (q: V3): V3 => add(q, [0, 0, -th])
    const A = e(a), B = e(b), n = unit([l[0] * sg * s.dz, l[1] * sg * s.dz, s.h])
    poly(roof, [a, b, B, A], n)
    poly(edge, [dn(a), dn(b), dn(B), dn(A)], mul(n, -1))
    poly(edge, [A, B, dn(B), dn(A)], mul(l, sg))
    if (ends[0]) poly(edge, [a, A, dn(A), dn(a)], mul(d, -1))
    if (ends[1]) poly(edge, [b, B, dn(B), dn(b)], d)
  })
}

function station(P: Parts, fine: boolean) {
  const g = 74.0, R = 82.8, x = -136.4, H = 7.8, DZ = 6.05, zAt = (q: number) => R - 0.2 - (Math.abs(q - x) * DZ) / H
  // Main roof, with the beaks that hang over both gables.
  gable(P.shingle, [x, -187, R], [x, -160.7, R], [{ h: H, dz: DZ }, { h: H, dz: DZ }], 0.22, P.timber)
  for (const [y, s] of [[-187, -1], [-160.7, 1]] as const) {
    const a: V3 = [x, y, R], b: V3 = [x, y + s * 1.1, R], h = 2.2, z = (h * DZ) / H
    for (const q of [1, -1]) { const c: V3 = [x + q * h, y, R - z]; poly(P.shingle, [a, b, c], [q * DZ, 0, H]); poly(P.timber, [a, b, c].map((v) => add(v as V3, [0, 0, -0.2])) as V3[], [-q * DZ, 0, -H]); poly(P.timber, [b, c, add(c, [0, 0, -0.2]), add(b, [0, 0, -0.2])], [q * 0.4, s, 0]) }
  }
  // Walls under it, with gables north and south.
  const w: P2[] = [[-143.4, -186.2], [-129.4, -186.2], [-129.4, -161.5], [-143.4, -161.5]]
  walls(P.timber, w, g, zAt(-143.4) + 0.05)
  for (const y of [-186.2, -161.5]) poly(P.timber, [[-143.4, y, zAt(-143.4)], [-129.4, y, zAt(-129.4)], [x, y, zAt(x)]], [0, y < -170 ? -1 : 1, 0])
  // West cross gable, tall, over the pond: white panels between timbers.
  const wy = -176.2, wR = 83.7
  gable(P.shingle, [-146.4, wy, wR], [x + 0.6, wy, wR], [{ h: 3.55, dz: 2.95 }, { h: 3.55, dz: 2.95 }], 0.22, P.timber, [true, false])
  poly(P.shingle, [[x + 0.6, wy, wR], [x + 0.6, wy - 3.2, wR - 2.66], [x + 0.6, wy + 3.2, wR - 2.66]], [1, 0, 0])
  walls(P.timber, [[-145.5, wy - 3.1], [x - 1.7, wy - 3.1], [x - 1.7, wy + 3.1], [-145.5, wy + 3.1]], g, 81.05)
  poly(P.timber, [[-145.5, wy - 3.1, 81], [-145.5, wy + 3.1, 81], [-145.5, wy, 83.45]], [-1, 0, 0])
  frame(P, [-145.52, wy, 78.2], [0, 1, 0], [-1, 0, 0], [[-2.85, 0, -1.55, 2.6], [-1.35, 0, -0.1, 2.6], [0.1, 0, 1.35, 2.6], [1.55, 0, 2.85, 2.6]], fine)
  for (const s of [1, -1]) frame(P, [-144.6, wy + s * 3.12, 78.6], [1, 0, 0], [0, s, 0], [[0, 0, 1.8, 2], [2.1, 0, 3.9, 2]], fine)
  // East cross gable, over the way out.
  const ey = -173.4, eR = 82.15
  gable(P.shingle, [x - 0.4, ey, eR], [-123.4, ey, eR], [{ h: 6.6, dz: 4.9 }, { h: 6.6, dz: 4.9 }], 0.22, P.timber, [false, true])
  walls(P.timber, [[x + 2, ey - 5.8], [-124.2, ey - 5.8], [-124.2, ey + 5.8], [x + 2, ey + 5.8]], g, eR - 0.24 - 5.8 * 0.742)
  poly(P.timber, [[-124.2, ey - 5.8, eR - 4.55], [-124.2, ey + 5.8, eR - 4.55], [-124.2, ey, eR - 0.24]], [1, 0, 0])
  // Lower roof over the channel's way in.
  const nR = 78.35, nx = -136.6
  gable(P.shingle, [nx, -161.5, nR], [nx, -153.5, nR], [{ h: 3.5, dz: 1.8 }, { h: 3.2, dz: 1.55 }], 0.2, P.timber, [false, true])
  walls(P.timber, [[-133.9, -161.5], [-133.9, -154.2], [-134.3, -154.2], [-134.3, -161.5]], g, 76.75)
  poly(P.timber, [[-139.6, -154.2, 76.6], [-133.9, -154.2, 76.85], [nx, -154.2, nR - 0.2]], [0, 1, 0]); poly(P.timber, [[-139.6, -154.2, 76.6], [-133.9, -154.2, 76.85], [nx, -154.2, nR - 0.2]], [0, -1, 0])
  for (const q of [[-139.5, -154.2], [-139.5, -158], [-136.4, -154.2]]) tube(P.timber, [[q[0], q[1], g - 1], [q[0], q[1], 76.7]], [0.16, 0.16], fine ? 6 : 4)
  if (!fine) return
  // Open bays along the pond and posts at the way out, read as dark gaps between posts.
  for (let y = -185.4; y < -161.4; y += 3) if (Math.abs(y - wy) > 3.6) slab(P.timber, [-143.7, y, 75.3], [0.14, 0, 0], [0, 0.14, 0], [0, 0, 1.4])
  for (const y of [-178.4, -175.1, -171.8, -168.5]) slab(P.timber, [-123.95, y, 75.7], [0.14, 0, 0], [0, 0.14, 0], [0, 0, 1.7])
  // Bargeboards.
  for (const [X, Y, Z, s] of [[-146.45, wy, wR, -1], [-123.35, ey, eR, 1]] as const) for (const q of [1, -1]) {
    const h = X < -130 ? 3.55 : 6.6, dz = X < -130 ? 2.95 : 4.9
    poly(P.timber, [[X + s * 0.04, Y, Z + 0.08], [X + s * 0.04, Y + q * h, Z - dz + 0.08], [X + s * 0.04, Y + q * h, Z - dz - 0.32], [X + s * 0.04, Y, Z - 0.32]], [s, 0, 0], true)
  }
}

/** Panels [u0, z0, u1, z1] on a wall at `o` running along `u`, facing `n`, each crossed by braces when `fine`. */
function frame(P: Parts, o: V3, u: V3, n: V3, list: number[][], fine: boolean) {
  const q = (a: number, z: number, d: number): V3 => add(o, add(mul(u, a), add(mul(n, d), [0, 0, z])))
  for (const [a, z0, b, z1] of list) {
    poly(P.white, [q(a, z0, 0.03), q(b, z0, 0.03), q(b, z1, 0.03), q(a, z1, 0.03)], n)
    if (fine) for (const [c, d] of [[a, b], [b, a]]) { const w = 0.09, k = Math.sign(d - c); poly(P.timber, [q(c, z0, 0.06), q(c + k * w * 1.6, z0, 0.06), q(d, z1, 0.06), q(d - k * w * 1.6, z1, 0.06)], n) }
  }
}

function boathouse(P: Parts, fine: boolean) {
  const C: P2 = [-185.3, -185.2], U: V3 = [0.42, -0.9075, 0], V: V3 = [0.9075, 0.42, 0]
  const q = (u: number, v: number, z: number): V3 => [C[0] + U[0] * u + V[0] * v, C[1] + U[1] * u + V[1] * v, z]
  const g = 74.0, R = 82.0, H = 7.0, DZ = 5.35, k = DZ / H, vF = 4.0, vB = -4.0, uW = 6.1, zE = R - 0.25 - uW * k
  gable(P.tile, q(0, -4.7, R), q(0, 4.75, R), [{ h: H, dz: DZ }, { h: H, dz: DZ }], 0.22, P.timber)
  const ring = [q(-uW, vB, 0), q(uW, vB, 0), q(uW, vF, 0), q(-uW, vF, 0)].map((p) => [p[0], p[1]] as P2)
  walls(P.tile, ring, g - 1, zE)
  for (const [v, s] of [[vF, 1], [vB, -1]] as const) poly(P.tile, [q(-uW, v, zE), q(uW, v, zE), q(0, v, R - 0.24)], mul(V, s))
  // The loft the trough runs through: a steeper roof across the first.
  const r2 = 82.95, h2 = 2.75, d2 = 2.75
  gable(P.tile, q(-5.4, 0, r2), q(5.2, 0, r2), [{ h: h2, dz: d2 }, { h: h2, dz: d2 }], 0.2, P.timber)
  for (const [u0, u1] of [[-4.9, -2], [2, 4.8]]) for (const s of [1, -1]) {
    const a = q(u0, s * 2.35, 0), b = q(u1, s * 2.35, 0), lo = (u: number) => R - Math.abs(u) * k - 0.4
    poly(P.timber, [[a[0], a[1], lo(u0)], [b[0], b[1], lo(u1)], [b[0], b[1], 80.45], [a[0], a[1], 80.45]], mul(V, s), true)
  }
  // Boards under the loft's floor at the two ends; the trough leaves above.
  for (const [u, s] of [[-4.9, -1], [4.8, 1]] as const) poly(P.timber, [q(u, -2.35, 78.0), q(u, 2.35, 78.0), q(u, 2.35, 79.0), q(u, -2.35, 79.0)], mul(U, s), true), poly(P.timber, [q(u, -2.35, 80.45), q(u, 2.35, 80.45), q(u, 0, r2 - 0.3)], mul(U, s), true)
  // Front, seen from the plaza: +u is the left-hand side.
  const f = (u: number, z: number, d = 0.045): V3 => q(u, vF + d, z), beam = (a: P2, b: P2, w: number) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (-(b[1] - a[1]) / L) * w, nz = ((b[0] - a[0]) / L) * w
    poly(P.timber, [f(a[0] - nx, a[1] - nz), f(b[0] - nx, b[1] - nz), f(b[0] + nx, b[1] + nz), f(a[0] + nx, a[1] + nz)], V)
  }
  const F1 = 77.15, top = (u: number) => R - 0.3 - Math.abs(u) * k
  for (const [a, b] of [[-1.85, 1.35], [-5.15, -1.95]]) poly(P.white, [f(a, 74.35, 0.02), f(b, 74.35, 0.02), f(b, 76.85, 0.02), f(a, 76.85, 0.02)], V)
  poly(P.timber, [f(2.4, 74.3, 0.02), f(3.6, 74.3, 0.02), f(3.6, 76.7, 0.02), f(2.4, 76.7, 0.02)], V)
  beam([-uW, F1], [uW, F1], 0.17)
  for (const u of [-5.4, -1.9, 1.5]) beam([u, 74.2], [u, F1], 0.12)
  const win = (u: number, z: number, w: number, h: number) => {
    const o = (e: number, d: number) => [f(u - w / 2 - e, z - e, d), f(u + w / 2 + e, z - e, d), f(u + w / 2 + e, z + h + e, d), f(u - w / 2 - e, z + h + e, d)]
    poly(P.white, o(0.12, 0.065), V); poly(P.window, o(0, 0.085), V)
    if (fine) for (const c of [-w / 6, w / 6]) poly(P.white, [f(u + c - 0.04, z, 0.105), f(u + c + 0.04, z, 0.105), f(u + c + 0.04, z + h, 0.105), f(u + c - 0.04, z + h, 0.105)], V)
  }
  for (const u of [-1.4, 0, 1.4]) win(u, 78.1, 1.05, 1.05)
  win(0, 79.95, 1.05, 1.05)
  for (const u of [-3.6, -2.15, 2.15, 3.6]) beam([u, F1], [u, Math.min(top(u), 82) - 0.05], 0.1)
  for (const z of [79.55]) beam([-top0(z), z], [top0(z), z], 0.1)
  function top0(z: number) { return (R - 0.35 - z) / k }
  // Behind and at the sides only the main timbers: no photo shows them close.
  for (const [o, d, n, L] of [[q(0, vB, 0), U, mul(V, -1), uW], [q(uW, 0, 0), V, U, 4], [q(-uW, 0, 0), V, mul(U, -1), 4]] as [V3, V3, V3, number][]) {
    const h = (a: number, z: number): V3 => { const p = add(o, add(mul(d, a), mul(n, 0.03))); return [p[0], p[1], z] }
    const board = (a: number, b: number, z0: number, z1: number) => poly(P.timber, [h(a, z0), h(b, z0), h(b, z1), h(a, z1)], n)
    board(-L, L, L > 5 ? 76.98 : 76.68, L > 5 ? 77.32 : 76.98)
    const m = Math.round(L / 1.6)
    for (let i = -m; i <= m; i++) { const a = (i / m) * (L - 0.1); board(a - 0.09, a + 0.09, 73, L > 5 ? Math.min(R - 0.35 - Math.abs(a) * k, 81.6) : 76.98) }
  }
  if (fine) {
    for (const z of [77.95]) beam([-top0(z), z], [top0(z), z], 0.08)
    for (const s of [1, -1]) {
      for (const u of [0.7]) beam([s * u, F1], [s * u, 81], 0.08)
      for (const u of [4.9]) beam([s * u, F1], [s * u, top(u)], 0.08)
      beam([s * 2.2, 77.3], [s * 3.5, 79.0], 0.08); beam([s * 0.1, 77.3], [s * 0.65, 77.9], 0.08); beam([s * 1.35, 77.3], [s * 0.75, 77.9], 0.08)
    }
    for (const u of [4.1, 5.0]) beam([u, 74.2], [u, F1], 0.08)
    beam([3.6, 75.6], [uW, 75.6], 0.08)
    for (const [a, b] of [[-5.4, 1], [-1.9, -1], [-1.9, 1], [1.5, -1]]) beam([a, 76.1], [a + b * 0.8, 76.85], 0.08)
    for (const s of [1, -1]) poly(P.timber, [f(0, R + 0.08, 0.78), f(s * H, R - DZ + 0.08, 0.78), f(s * H, R - DZ - 0.32, 0.78), f(0, R - 0.32, 0.78)], V, true)
    // Ridge tiles.
    for (const [a, b] of [[q(0, 2.5, R + 0.04), q(0, 4.8, R + 0.04)], [q(0, -4.7, R + 0.04), q(0, -2.5, R + 0.04)], [q(-5.45, 0, r2 + 0.04), q(5.25, 0, r2 + 0.04)]]) tube(P.tile, [a, b], [0.14, 0.14], 5, 'both')
  }
  // Landing beside the lift's top.
  slab(P.timber, q(6.6, 1.2, 79.6), mul(U, 1.7), mul(V, 1.0), [0, 0, 0.13])
}

type Parts = Record<'trough' | 'timber' | 'shingle' | 'tile' | 'white' | 'window', Part>
function build(fine: boolean): Parts {
  const P: Parts = { trough: new Part(), timber: new Part(), shingle: new Part(), tile: new Part(), white: new Part(), window: new Part() }
  const fs = frames(fine ? 7 : 10, fine ? 6 : 10), sides = fine ? 8 : 5
  trough(fs, P, fine)
  // The lifts' walkways, as they stand since 2017 at the latest.
  walk(range(fs, -183.6, -174, -211, -190, 'air'), P, -1, { w: 1.15, dz: -0.25, rail: true, fine, steps: true })
  const lift2 = range(fs, -172, -160, -242, -208.6, 'air')
  walk(lift2, P, 1, { w: 1.0, dz: -0.2, rail: true, fine, steps: true })
  walk(range(fs, -172, -160, -217.4, -208.6, 'air'), P, -1, { w: 1.3, dz: -0.2, rail: true, fine })
  walk(range(fs, -172, -160, -209.6, -196.5, 'air'), P, -1, { w: 0.9, dz: -0.35, rail: false, fine, steps: true })
  // Posts under both lifts and the drop.
  const post = (f: F, off: number, r: number, base = 72.6) => { const b = at(f, off, 0); tube(P.timber, [[b[0], b[1], base], [b[0], b[1], f.p[2] - DEPTH - 0.35]], [r, r], sides, true) }
  for (const [y, x, off, r] of [[-205.2, -177, 0, 0.2], [-199.6, -180, 0, 0.22], [-194, -182, 0, 0.22], [-192.6, -183, -1.7, 0.16], [-191.2, -183, -1.7, 0.16], [-236.5, -167, 0, 0.24], [-228.5, -166, 0, 0.26], [-218.7, -164, 0, 0.28], [-214, -164, 1.6, 0.2], [-214, -164, -1.6, 0.2], [-203.4, -162, 0, 0.26], [-198.6, -161, 0, 0.24]] as const) post(near(fs, y, 'air', x), off, r)
  // The broad double pier under the head of the drop, and the pump's block.
  const pier = near(fs, -207.6, 'air', -163)
  for (const s of [0.62, -0.62]) slab(P.timber, [pier.p[0] + pier.l[0] * s, pier.p[1] + pier.l[1] * s, 77.6], mul(pier.l, 0.42), [pier.t[0] * 0.4, pier.t[1] * 0.4, 0], [0, 0, 5.1], 'd')
  slab(P.timber, [-160.2, -205.6, 73.9], [0.9, 0, 0], [0, 0.9, 0], [0, 0, 1.2], 'd')
  // White floodlight box on the crest, and the lamps on their poles.
  const c = near(fs, -210.6, 'air', -163), box = at(c, -2.35, 0.35)
  slab(P.white, box, mul(c.l, 0.22), [0, 0.62, 0], [0, 0, 0.85])
  const lamp = (x: number, y: number, z0: number, z1: number, arm: P2) => {
    tube(P.timber, [[x, y, z0], [x, y, z1]], [0.09, 0.09], fine ? 5 : 3)
    slab(P.white, [x + arm[0], y + arm[1], z1], [0.45, 0, 0], [0, 0.35, 0], [0, 0, 0.16])
  }
  const l1 = at(near(fs, -214.8, 'air', -163), -2.05, 0)
  lamp(l1[0], l1[1], l1[2] - 0.3, 88.4, [0, 0.5]); lamp(-164.0, -201.6, 72.8, 82.9, [0.4, 0])
  boathouse(P, fine)
  station(P, fine)
  // Board screen along the terrace's edge, with its sloping top.
  const a: V3 = [-224.6, -186.6, 0], b: V3 = [-221.9, -200, 0], d = unit(sub(b, a)), l: V3 = [-d[1], d[0], 0], Q = (p: V3, o: number, z: number): V3 => [p[0] + l[0] * o, p[1] + l[1] * o, z]
  const S = (p: V3) => [Q(p, -0.5, 77), Q(p, -0.5, 80.7), Q(p, 0.45, 80.2), Q(p, 0.45, 77)], SA = S(a), SB = S(b)
  poly(P.timber, [SA[0], SA[1], SB[1], SB[0]], mul(l, -1)); poly(P.shingle, [SA[1], SA[2], SB[2], SB[1]], [0, 0, 1]); poly(P.timber, [SA[2], SA[3], SB[3], SB[2]], l)
  poly(P.timber, SA, mul(d, -1)); poly(P.timber, SB, d)
  // Its counterpart on the lake side, where the garden railway passes under.
  slab(P.timber, [-218.9, -196.9, 78.9], mul(d, 3.7), mul(l, 0.1), [0, 0, 1.4])
  // Handrails: inside of the terrace's S, and along the far pond.
  const rail = (list: F[], off: number, h: number, base: (f: F) => number) => {
    for (let i = 0; i < list.length; i++) {
      const f = list[i], p = at(f, off, 0), z = base(f)
      tube(P.timber, [[p[0], p[1], z - 0.6], [p[0], p[1], z + h]], [0.07, 0.07], fine ? 4 : 3)
      if (!i) continue
      const e = list[i - 1], o = at(e, off, 0), y = base(e)
      for (const u of fine ? [0.5, 1] : [1]) { const A: V3 = [o[0], o[1], y + h * u], B: V3 = [p[0], p[1], z + h * u]; if (fine) tube(P.timber, [A, B], [0.055, 0.055], 4); else for (const s of [1, -1]) poly(P.timber, [A, B, add(B, [0, 0, -0.25]), add(A, [0, 0, -0.25])], mul(f.l, s)) }
    }
  }
  rail(range(fs, -205, -188.9, -186, -176, 'grade'), 1.55, 1.0, (f) => f.g + 0.3)
  rail(range(fs, -213, -196.5, -235, -226, 'grade'), 1.7, 1.5, (f) => f.p[2] - 0.9)
  // Brick wall round the north bend, with its light green railing.
  const bend = [...range(fs, -161, -153, -166, -139, 'grade').filter((f) => f.p[1] > -163), ...range(fs, -153, -137.4, -153.5, -139, 'grade')], off = 1.95
  for (let i = 0; i < bend.length; i++) {
    const p = at(bend[i], off, 0), pl = (z: number, o = 0): V3 => { const r = at(bend[i], off + o, 0); return [r[0], r[1], z] }
    if (i + 1 < bend.length) {
      if (!i) poly(P.tile, [pl(73), pl(73, 0.3), pl(75.75, 0.3), pl(75.75)], mul(bend[i].t, -1))
      const n = (z: number, o = 0): V3 => { const r = at(bend[i + 1], off + o, 0); return [r[0], r[1], z] }, li = mul(bend[i].l, -1)
      poly(P.tile, [pl(73), n(73), n(75.75), pl(75.75)], li); poly(P.tile, [pl(73, 0.3), n(73, 0.3), n(75.75, 0.3), pl(75.75, 0.3)], mul(li, -1)); poly(P.white, [pl(75.75), n(75.75), n(75.75, 0.3), pl(75.75, 0.3)], [0, 0, 1])
      if (fine) for (const z of [76.25, 76.75]) tube(P.trough, [pl(z, 0.15), n(z, 0.15)], [0.05, 0.05], 4)
      else for (const s of [1, -1]) poly(P.trough, [pl(76.55, 0.15), n(76.55, 0.15), n(76.75, 0.15), pl(76.75, 0.15)], mul(li, s))
    } else for (const s of [1]) poly(P.tile, [pl(73), pl(73, 0.3), pl(75.75, 0.3), pl(75.75)], mul(bend[i].t, s))
    tube(P.trough, [pl(75.7, 0.15), pl(76.75, 0.15)], [0.06, 0.06], fine ? 4 : 3)
    if (fine) { const r = at(bend[i], -1.75, 0); if (i % 2 === 0) tube(P.timber, [[r[0], r[1], 72.8], [r[0], r[1], 76.4]], [0.17, 0.14], 6, true) }
  }
  return P
}

function save(P: Parts, file: string) {
  let height = 0
  for (const p of Object.values(P)) for (let i = 0; i < p.pos.length; i += 3) {
    p.pos[i] -= ANCHOR[0]; p.pos[i + 2] += ANCHOR[1]
    p.pos[i + 1] = Math.max(0, p.pos[i + 1] - DATUM); height = Math.max(height, p.pos[i + 1])
  }
  const glb = writeGlb('Wildwasserbahn', [
    { part: P.trough, material: TURQUOISE }, { part: P.timber, material: TIMBER }, { part: P.shingle, material: SHINGLE },
    { part: P.tile, material: TILE }, { part: P.white, material: WHITE }, { part: P.window, material: PALETTE.window },
  ], { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: +height.toFixed(1) })
  Bun.write(new URL(`../models/${file}.glb`, import.meta.url).pathname, glb)
  console.log(`${file}: ${Object.entries(P).map(([n, p]) => `${n} ${p.triangles}`).join(', ')}; ${Object.values(P).reduce((s, p) => s + p.triangles, 0)} triangles, ${glb.length} bytes`)
  return height
}
if (import.meta.main) {
  save(build(false), 'heidepark-wildwasserbahn')
  const h = save(build(true), 'heidepark-wildwasserbahn.detail'), ll = toLonLat(ANCHOR)
  console.log(`height ${h.toFixed(2)} m; anchor ${ll[0].toFixed(7)}, ${ll[1].toFixed(7)}`)
}
