/**
 * Alte Handelsboerse, Leipzig: the small Baroque exchange on the Naschmarkt, with its forecourt and double stairs.
 *
 * Frame: x along the stair front (east), y north, z up, turned by the placement bearing 3.4; origin in the centre of the
 * building, y = 0 at about 113.0 m a.s.l. The Goethe monument in front is not part of the model.
 *
 * Sources (all may shape a model):
 *   - 1 Naschmarkt 2 Leipzig.jpg, Freddo213, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:1_Naschmarkt_2_Leipzig.jpg
 *   - Alte Handelsbörse - Leipzig (DED5) - 2025-11-24 - 1.jpg, Chabe01, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Alte_Handelsb%C3%B6rse_-_Leipzig_(DED5)_-_2025-11-24_-_1.jpg
 *   - Alte Handelsbörse - Leipzig (DED5) - 2025-11-24 - 2.jpg, Chabe01, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Alte_Handelsb%C3%B6rse_-_Leipzig_(DED5)_-_2025-11-24_-_2.jpg
 *   - 33300-Leipzig-2008-Alte Börse, Vollbild-Brück & Sohn Kunstverlag.jpg, Brück & Sohn, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:33300-Leipzig-2008-Alte_B%C3%B6rse,_Vollbild-Br%C3%BCck_%26_Sohn_Kunstverlag.jpg
 *   - 20090908210DR Leipzig Alte Handelsbörse am Naschmarkt.jpg, Jörg Blobelt, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:20090908210DR_Leipzig_Alte_Handelsb%C3%B6rse_am_Naschmarkt.jpg
 *   - Alte Börse Leipzig (3).jpg, Aagnverglaser, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Alte_B%C3%B6rse_Leipzig_(3).jpg
 *   - Leipzig - Naschmarkt - Alte Börse 02 ies.jpg, Frank Vincentz, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Leipzig_-_Naschmarkt_-_Alte_B%C3%B6rse_02_ies.jpg
 *   - Leipzig - Salzgäßchen - Alte Börse 01 ies.jpg, Frank Vincentz, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Leipzig_-_Salzg%C3%A4%C3%9Fchen_-_Alte_B%C3%B6rse_01_ies.jpg
 *   - Alte Handelsbörse Leipzig Rückseite.jpg, Saarländer1950, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Alte_Handelsb%C3%B6rse_Leipzig_R%C3%BCckseite.jpg
 *   - Alte Börse Leipzig (nachts) (1).jpg, Aagnverglaser, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Alte_B%C3%B6rse_Leipzig_(nachts)_(1).jpg
 *   - DOM1, DGM1, LoD2 and DOP20, GeoSN, DL-DE-BY-2.0
 *     https://www.geodaten.sachsen.de/
 *   - Alte Handelsbörse (Leipzig), Wikipedia, Wikipedia contributors, CC BY-SA 4.0
 *     https://de.wikipedia.org/wiki/Alte_Handelsb%C3%B6rse_(Leipzig)
 *
 * Measured: plan 13.7 x 20.7 m, eaves and rail height from LoD2 and DOM1; all heights and axes of the walls from the frontal
 *   west photo (Freddo213) and the frontal front photo (Chabe01), scaled to that plan.
 * Published (Wikipedia): begun 1678, finished 1687, design probably by Johann Georg Starcke; burnt 1943, rebuilt 1955-1962;
 *   the porch was removed and the original front with its forecourt restored 1905-1907.
 * Estimated: depths of reveals and mouldings, forecourt and stair depth, spouts, poses of the four statues, colours.
 * Invented: the east side. No photo shows it frontally, so it repeats the west side, with the small door under the landing.
 *   The roof behind the balustrade is a plain shallow hip.
 * Left out: block joints of the ground floor, eared window frames, bottle glass, marbling, ironwork of the gate.
 * The yard and its stairs are drawn 0.55 m higher than they are (LIFT): the map's ground rises up to 0.8 m there and would bury them.
 * No gold: the festoons, drops and lion masks are ochre-yellow paint in the close photos (Frank Vincentz), not gilding.
 *   The shield and helmet are gilded in reality and drawn in the same ochre.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { bar, block, cullHidden, fill, framed, moulding, pane, plate, quad, rect, reveal, ribbon, roundel, strip, tri, walls, type Contour, type Facet, type XY } from './leipzig-thomaskirche'

const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const HX = 6.85, HY = 10.35 // half the building
const PLAN: XY[] = [[HX, -HY], [HX, HY], [-HX, HY], [-HX, -HY]]
const Z = { string: 4.55, sill: 4.85, cap: 10.05, arch: 10.3, eave: 11.75, base: 12.15, rail: 12.95 }
const WS = -HY // the front to the Naschmarkt; `out` counts from it to the south
const FLOOR = { platform: 4.4, landing: 2.5, yard: 0.85 } // yard: about 0.3 m in reality; the map's drawn ground is up to 0.8 over y = 0 here (LIFT 0.55)

function turned(to: Part, draw: (p: Part) => void) {
  const t = new Part(); draw(t)
  const v = (i: number): V3 => [t.pos[i], -t.pos[i + 2], t.pos[i + 1]]
  for (let i = 0; i < t.pos.length; i += 9) to.tri(v(i), v(i + 6), v(i + 3))
}
/** Low arch: a flat ellipse on two uprights, from the left foot to the right foot. */
const bow = (c: number, w: number, z0: number, zs: number, rise: number, seg: number): XY[] => [[c - w / 2, z0], ...range(seg + 1).map((i): XY => { const a = Math.PI * (1 - i / seg); return [c + (w / 2) * Math.cos(a), zs + rise * Math.sin(a)] }), [c + w / 2, z0]]
/** The same as a closed outline, counter-clockwise. */
const pane3 = (c: number, w: number, z0: number, zs: number, rise: number, seg: number): Contour => [[c - w / 2, z0], [c + w / 2, z0], ...range(seg + 1).map((i): XY => { const a = (Math.PI * i) / seg; return [c + (w / 2) * Math.cos(a), zs + rise * Math.sin(a)] })]
/** A tapered limb between two points, both ends closed. */
function limb(p: Part, a: V3, b: V3, r0: number, r1: number, n: number, flat = 1, turn = 0) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), u = d.map((x) => x / l), h = Math.abs(u[2]) < 0.8 ? [0, 0, 1] : [Math.cos(turn), Math.sin(turn), 0]
  let s = [h[1] * u[2] - h[2] * u[1], h[2] * u[0] - h[0] * u[2], h[0] * u[1] - h[1] * u[0]]; const sl = Math.hypot(...s); s = s.map((x) => x / sl)
  const t = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]]
  const N = (i: number) => { const q = (2 * Math.PI * i) / n; return [0, 1, 2].map((k) => s[k] * Math.cos(q) + t[k] * Math.sin(q) * flat) }
  const ring = (c: V3, r: number): V3[] => range(n).map((i): V3 => { const q = N(i); return [c[0] + q[0] * r, c[1] + q[1] * r, c[2] + q[2] * r] })
  const A = ring(a, r0), B = ring(b, r1), M = range(n).map((i): V3 => { const q = N(i), m = Math.hypot(...q); return [q[0] / m, q[1] / m, q[2] / m] })
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; p.tri(A[i], A[j], B[j], undefined, undefined, undefined, [M[i], M[j], M[j]]); p.tri(A[i], B[j], B[i], undefined, undefined, undefined, [M[i], M[j], M[i]]) }
  for (let i = 1; i < n - 1; i++) { tri(p, B[0], B[i], B[i + 1]); tri(p, A[0], A[i + 1], A[i]) }
}
/** Smooth round body from a profile of [radius, z]. */
function turn(p: Part, x: number, y: number, prof: [number, number][], n: number) {
  const v = (k: number, i: number): V3 => [x + prof[k][0] * Math.cos((2 * Math.PI * i) / n), y + prof[k][0] * Math.sin((2 * Math.PI * i) / n), prof[k][1]]
  for (let k = 0; k < prof.length - 1; k++) { const dr = prof[k][0] - prof[k + 1][0], dz = prof[k + 1][1] - prof[k][1], h = Math.hypot(dr, dz) || 1, m = (i: number): V3 => [(dz / h) * Math.cos((2 * Math.PI * i) / n), (dz / h) * Math.sin((2 * Math.PI * i) / n), dr / h]
    for (let i = 0; i < n; i++) { if (prof[k][0] > 1e-3) p.tri(v(k, i), v(k, i + 1), v(k + 1, i + 1), undefined, undefined, undefined, [m(i), m(i + 1), m(i + 1)]); if (prof[k + 1][0] > 1e-3) p.tri(v(k, i), v(k + 1, i + 1), v(k + 1, i), undefined, undefined, undefined, [m(i), m(i + 1), m(i)]) } }
}
const orb = (p: Part, x: number, y: number, z: number, r: number, n: number, b: number) => turn(p, x, y, range(b + 1).map((i): [number, number] => { const a = Math.PI * (i / b); return [Math.max(0, r * Math.sin(a)), z - r * Math.cos(a)] }), n)
/** A beam of rectangular section between two points, `w` wide, from `z0` to `z1` over them. */
function girder(p: Part, a: V3, b: V3, w: number, z0: number, z1: number, open = false) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(-(b[1] - a[1]) / l) * w / 2, ((b[0] - a[0]) / l) * w / 2]
  const P = (q: V3, k: number, z: number): V3 => [q[0] + n[0] * k, q[1] + n[1] * k, q[2] + z]
  quad(p, P(a, -1, z0), P(b, -1, z0), P(b, -1, z1), P(a, -1, z1)); quad(p, P(b, 1, z0), P(a, 1, z0), P(a, 1, z1), P(b, 1, z1))
  quad(p, P(a, -1, z1), P(b, -1, z1), P(b, 1, z1), P(a, 1, z1)); quad(p, P(a, 1, z0), P(b, 1, z0), P(b, -1, z0), P(a, -1, z0)); if (open) return
  quad(p, P(a, 1, z0), P(a, -1, z0), P(a, -1, z1), P(a, 1, z1)); quad(p, P(b, -1, z0), P(b, 1, z0), P(b, 1, z1), P(b, -1, z1))
}

export function build(hi: boolean) {
  const [wh, fi, ye, gl, wd, bl] = range(6).map(() => new Part())
  const F = walls(PLAN, true), [E, N, W, So] = F, S = (a: number, b: number) => (hi ? a : b)
  const box = (p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) => { const c = rect(s0, s1, z0, z1); fill(p, f, c, d1); reveal(p, f, c, d0, c, d1) }
  // axes of the pilasters and of the bays between them, from the left end of each front
  const axes = (w: number, n: number, e: number) => range(n).map((i) => e + ((w - 2 * e) * i) / (n - 1))
  const mids = (a: number[]) => a.slice(1).map((s, i) => (s + a[i]) / 2)
  const LONG = axes(2 * HY, 8, 0.88), NORTH = axes(2 * HX, 6, 0.95), SOUTH = [1.1, 3.4, 2 * HX - 3.4, 2 * HX - 1.1]

  // ---- ground floor
  const T = 0.95, YL = 4.6 // the open hall behind the north front reaches to here
  const way = (f: Facet, c: number): XY[] => {
    const seg = S(12, 4), b = bow(c, 4.1, 0, 2.1, 1.42, seg), n = b.length
    for (let i = 0; i < n - 1; i++) quad(wh, f.at(...b[i + 1], 0), f.at(...b[i], 0), f.at(...b[i], -T), f.at(...b[i + 1], -T))
    if (hi) ribbon(wh, f, bow(c, 4.42, 2.1, 2.1, 1.58, seg).slice(1, -1), 0.32, 0, 0.1)
    if (hi) for (const k of [-1, 1]) strip(wh, f, c + k * 2.24 - 0.2, c + k * 2.24 + 0.2, 1.93, 2.12, 0.14)
    return b
  }
  const lights = (f: Facet, c: number): Contour => {
    const seg = S(10, 4), a = pane3(c, 2.6, 1.2, 2.15, 1.12, seg), o = pane3(c, 3.4, 0.98, 2.15, 1.5, seg)
    if (!hi) return pane(gl, f, a, 0, 0.1)
    framed({ frame: wh, glass: gl }, f, 0, a, o, 0.35, 0.1); strip(wh, f, c - 1.78, c + 1.78, 0.86, 1.02, 0.2)
    for (const s of [-0.65, 0, 0.65]) bar(wd, f, [c + s + 0.045, 1.2], [c + s + 0.045, 2.15 + 1.12 * Math.sqrt(1 - (s / 1.3) ** 2) - 0.02], 0.09, -0.35, -0.24, 'et'); bar(wd, f, [c - 1.3, 2.1], [c + 1.3, 2.1], 0.09, -0.35, -0.23, 'e')
    return a
  }
  const floor0 = (f: Facet, ways: number[], win: number[]) => {
    const L = ways.map((c) => way(f, c)), holes = win.map((c) => lights(f, c)), l = f.l(0), r = f.r(0)
    plate(wh, f, [[r, Z.string], [l, Z.string], [l, 0], ...L.flat(), [r, 0]], holes)
    if (ways.length) turned(wh, (q) => plate(q, f, [[f.w - (f === E ? 0 : T), 4.2], [f === W ? 0 : T, 4.2], [f === W ? 0 : T, 0], ...L.flat(), [f.w - (f === E ? 0 : T), 0]], [], -T))
    // plinth
    if (hi) { let s = f.l(0.08); for (const c of [...ways, 99]) { const e = c === 99 ? f.r(0.08) : c - 2.05; box(wh, f, s, e, 0, 0.72, 0, 0.08); s = c + 2.05 } }
  }
  floor0(W, [3.25], [8.3, 12.95, 17.5]); floor0(E, [2 * HY - 3.25], [2 * HY - 8.3, 2 * HY - 12.95, 2 * HY - 17.5]); floor0(N, [3.35, 2 * HX - 3.35], [])
  plate(wh, So, [[2 * HX, 0], [2 * HX, Z.string], [0, Z.string], [0, 0]])
  { const inner = walls([[HX - 0.05, YL], [-HX + 0.05, YL]])[0]; plate(wh, inner, rect(0, inner.w, 0, 4.25), [3.3, 2 * HX - 3.4].map((c) => { const a = pane3(c, 2.5, 0.9, 2.05, 1.1, S(8, 4)); if (!hi) return pane(gl, inner, a, 0, 0.1); reveal(wh, inner, a, 0, a, -0.3); fill(gl, inner, a, -0.3); bar(wd, inner, [c + 0.45, 0.9], [c + 0.45, 3.05], 0.08, -0.3, -0.2, 'et'); return a }))
    quad(wh, [-HX + 0.05, HY - 0.05, 4.2], [HX - 0.05, HY - 0.05, 4.2], [HX - 0.05, YL, 4.2], [-HX + 0.05, YL, 4.2]) }

  // ---- string course, broken forward under every pilaster, with the lion masks as its consoles
  moulding(wh, PLAN, true, hi ? [[0, 4.1], [0.06, 4.12], [0.06, 4.45], [0.24, 4.66], [0.24, 4.78], [0, 4.82]] : [[0, 4.42], [0.24, 4.66], [0.24, 4.78], [0, 4.82]])
  const lion = (f: Facet, s: number) => {
    const z = 4.12
    if (!hi) { const c: Contour = [[s - 0.38, z + 0.2], [s, z - 0.46], [s + 0.38, z + 0.2]]; fill(ye, f, c, 0.26); reveal(ye, f, c, 0, c, 0.26); return }
    const mane: Contour = range(12).map((i): XY => { const a = (i * Math.PI) / 6 + 0.1, r = i % 2 ? 0.35 : 0.47; return [s + r * Math.cos(a), z + Math.min(0.3, r * Math.sin(a) * 1.02)] })
    plate(ye, f, mane, [], 0.18); reveal(ye, f, mane, 0, mane, 0.18)
    const face = roundel(s, z + 0.02, 0.25, 8), snout = roundel(s, z - 0.05, 0.13, 6); reveal(ye, f, face, 0.18, roundel(s, z + 0.02, 0.2, 8), 0.27); fill(ye, f, roundel(s, z + 0.02, 0.2, 8), 0.27); reveal(ye, f, snout, 0.27, roundel(s, z - 0.05, 0.09, 6), 0.36); fill(ye, f, roundel(s, z - 0.05, 0.09, 6), 0.36)
    box(wh, f, s - 0.46, s + 0.46, 4.45, 4.8, 0.2, 0.42); box(wh, f, s - 0.52, s + 0.52, 4.66, 4.79, 0.2, 0.5)
  }
  // ---- the main storey
  const drop = (f: Facet, s: number) => { // the hanging bunch of leaves on a pilaster's shaft
    const top = 9.42, bot = 5.75
    if (!hi) { const c: Contour = [[s - 0.2, top], [s, bot], [s + 0.2, top]]; fill(ye, f, c, 0.2); reveal(ye, f, c, 0.12, c, 0.2); return }
    const n = 6, half = range(n).flatMap((i): XY[] => { const z = top - ((top - bot) * i) / n, w = i > 3 ? 0.21 - (i - 3) * 0.045 : 0.13 + 0.08 * Math.min(1, (i + 1) / 3); return [[w * 0.62, z], [w, z - 0.28]] })
    const c: Contour = [...half.map(([x, z]): XY => [s + x, z]).reverse(), ...half.map(([x, z]): XY => [s - x, z])], k: Contour = [[s, bot - 0.12], ...c]
    plate(ye, f, k, [], 0.22); reveal(ye, f, k, 0.13, k, 0.22)
    const v = (x: number, z: number, d: number) => f.at(s + x, z, d); for (const m of [-1, 1]) { const q = [v(0.09 * m, top - 0.1, 0.21), v(0, top - 0.1, 0.32), v(0, bot + 0.2, 0.32), v(0.09 * m, bot + 0.3, 0.21)]; if (m < 0) q.reverse(); quad(ye, q[0], q[1], q[2], q[3]) }
    // bow
    for (const m of [-1, 1]) { const loop: XY[] = [[0.03, 9.5], [0.24, 9.68], [0.3, 9.5], [0.03, 9.45]].map(([x, z]): XY => [s + m * x, z]); ribbon(ye, f, loop, 0.08, 0.12, 0.23); ribbon(ye, f, [[s + m * 0.05, 9.44], [s + m * 0.27, 9.14]], 0.09, 0.12, 0.2) }
    ribbon(ye, f, [[s, 9.38], [s, 9.84]], 0.12, 0.12, 0.26)
  }
  const pilaster = (f: Facet, s: number) => {
    const h = 0.4
    if (!hi) { pane(wh, f, rect(s - h, s + h, Z.sill - 0.1, 9.95), 0, 0.13); const c: Contour = [[s - 0.45, 9.9], [s + 0.45, 9.9], [s + 0.65, 10.28], [s - 0.65, 10.28]]; pane(wh, f, c, 0, 0.28); quad(wh, f.at(s - 0.45, 9.9, 0), f.at(s + 0.45, 9.9, 0), f.at(s + 0.45, 9.9, 0.28), f.at(s - 0.45, 9.9, 0.28)) }
    else {
      box(wh, f, s - h, s + h, 5.15, 10, 0, 0.13); box(wh, f, s - 0.5, s + 0.5, 4.8, 5.04, 0, 0.27)
      box(wh, f, s - 0.62, s + 0.62, 10.2, 10.31, 0, 0.32); box(wh, f, s - 0.46, s + 0.46, 9.98, 10.21, 0, 0.24)
      for (const k of [-1, 1]) { const r = roundel(s + k * 0.5, 10.02, 0.2, 8); fill(wh, f, r, 0.33); reveal(wh, f, r, 0, r, 0.33) }
    }
    drop(f, s)
  }
  const swag = (f: Facet, c: number, w: number, z: number, sag: number, tail = 0.5, d = 0) => {
    const n = S(4, 2), P = range(n + 1).map((i): XY => { const t = (2 * i) / n - 1; return [c + (w / 2) * t, z - sag * (1 - t * t)] })
    if (!hi) { ribbon(ye, f, P, 0.24, d, d + 0.13, false, false); return }
    { // a rounded bundle: broad at the wall, narrow in front, thickest in the middle
      const N = P.map((_, i): XY => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }), k = (i: number) => 0.7 + 0.42 * Math.sin((Math.PI * i) / n)
      const Q = (i: number, w: number, o: number) => f.at(P[i][0] + N[i][0] * w * k(i), P[i][1] + N[i][1] * w * k(i), o)
      for (let i = 0; i < n; i++) for (const [w0, o0, w1, o1] of [[-0.15, d, -0.07, d + 0.19], [-0.07, d + 0.19, 0.07, d + 0.19], [0.07, d + 0.19, 0.15, d]]) quad(ye, Q(i, w0, o0), Q(i + 1, w0, o0), Q(i + 1, w1, o1), Q(i, w1, o1))
    }
    for (const k of [-1, 1]) { const x = c + (k * w) / 2, t: Contour = [[x - 0.09, z + 0.04], [x - 0.13, z - tail * 0.62], [x, z - tail], [x + 0.13, z - tail * 0.62], [x + 0.09, z + 0.04]]; fill(ye, f, t, d + 0.17); reveal(ye, f, t, d, t, d + 0.17) }
  }
  const bay = (f: Facet, c: number, w: number): Contour[] => {
    const a = rect(c - w / 2, c + w / 2, 5.5, 7.65), b = rect(c - w / 2, c + w / 2, 8.8, 9.3)
    if (!hi) { pane(gl, f, a, 0, 0.1); pane(gl, f, b, 0, 0.1); swag(f, c, 1.5, 8.5, 0.3); return [] }
    const g = { frame: wh, glass: gl }, x = 0.26
    framed(g, f, 0, a, rect(c - w / 2 - x, c + w / 2 + x, 5.42, 7.95), 0.3, 0.09); framed(g, f, 0, b, rect(c - w / 2 - x, c + w / 2 + x, 8.72, 9.58), 0.3, 0.09)
    box(wh, f, c - w / 2 - 0.4, c + w / 2 + 0.4, 5.32, 5.45, 0, 0.2); box(wh, f, c - w / 2 - 0.4, c + w / 2 + 0.4, 8.6, 8.75, 0, 0.19)
    bar(wd, f, [c + 0.045, 5.5], [c + 0.045, 7.65], 0.09, -0.3, -0.18, 'e'); bar(wd, f, [c - w / 2, 6.68], [c + w / 2, 6.68], 0.09, -0.3, -0.17, 'e'); bar(wd, f, [c + 0.04, 8.8], [c + 0.04, 9.3], 0.08, -0.3, -0.18, 'e')
    swag(f, c, 1.5, 10.08, 0.32, 0.45); swag(f, c, 1.5, 8.5, 0.3); swag(f, c, 1.45, 5.17, 0.2, 0.3)
    return [a, b]
  }
  const storey = (f: Facet, ax: number[], bays: number[], more: Contour[] = []) => { ax.forEach((s) => { pilaster(f, s); lion(f, s) }); plate(fi, f, rect(0, f.w, Z.sill - 0.1, Z.arch + 0.05), [...bays.flatMap((c) => bay(f, c, 1.1)), ...more]) }
  storey(W, LONG, mids(LONG)); storey(E, LONG, mids(LONG)); storey(N, NORTH, mids(NORTH))
  // rusticated corners
  for (let i = 0; i < 4; i++) { const f = F[i], g = F[(i + 1) % 4]
    if (hi) for (let k = 0; k < 20; k++) { const z = 0.75 + k * 0.48, h = 0.42; if (z > 3.95 && z < 4.75) continue; if (z + h > 9.95) break; const o = k % 2 ? 0.1 : 0.1, La = z > 4.8 ? [0.46, 0.53, 0.46, 0.68] : [0.8, 0.8, 0.8, 0.8], L = La[i], M = La[(i + 1) % 4]; const q = (a: Facet, s0: number, s1: number) => { fill(wh, a, rect(s0, s1, z, z + h), o) }
      q(f, f.w - L, f.r(o)); q(g, g.l(o), M); for (const [zz, up] of [[z, 0], [z + h, 1]]) { const P = [f.at(f.w - L, zz, 0), f.at(f.w - L, zz, o), f.at(f.r(o), zz, o), g.at(M, zz, o), g.at(M, zz, 0)], c = f.at(f.w, zz, 0); for (let j = 0; j < 4; j++) if (up) tri(wh, c, P[j], P[j + 1]); else tri(wh, c, P[j + 1], P[j]) }
      quad(wh, f.at(f.w - L, z, 0), f.at(f.w - L, z, o), f.at(f.w - L, z + h, o), f.at(f.w - L, z + h, 0)); quad(wh, g.at(M, z, o), g.at(M, z, 0), g.at(M, z + h, 0), g.at(M, z + h, o)) }
    else for (const [a, s] of [[f, f.w - 0.42], [g, 0]] as [Facet, number][]) fill(wh, a, rect(s, s + 0.42, Z.sill, Z.arch), 0.07) }

  // ---- entablature, gutter, balustrade, roof
  moulding(wh, PLAN, true, hi ? [[0, 10.3], [0.14, 10.3], [0.14, 10.48], [0.2, 10.5], [0.2, 10.7], [0.32, 10.82], [0.18, 10.88], [0.18, 11.12], [0.4, 11.3], [0.4, 11.4], [0.72, 11.58], [0.72, 11.66], [0, 11.68]] : [[0, 10.3], [0.18, 10.35], [0.3, 10.82], [0.18, 10.9], [0.72, 11.58], [0, 11.68]])
  moulding(wd, PLAN, true, [[0.6, 11.64], [0.88, 11.64], [0.88, 11.78], [-0.3, 11.86]])
  const ring = (d: number, z: number): V3[] => PLAN.map(([x, y]): V3 => [x + Math.sign(x) * d, y + Math.sign(y) * d, z])
  { const e = ring(-0.3, 11.86), a: V3 = [0, -HY + 5.8, 13.05], b: V3 = [0, HY - 5.8, 13.05]; quad(fi, e[0], e[1], b, a); quad(fi, e[2], e[3], a, b); tri(fi, e[1], e[2], b); tri(fi, e[3], e[0], a) }
  const baluster = (x: number, y: number, z0: number, z1: number, r = 0.11) => {
    const h = z1 - z0
    if (!hi) { const q = (k: number, z: number): V3[] => [[-k, -k], [k, -k], [k, k], [-k, k]].map(([a, b]): V3 => [x + a, y + b, z]); wh.loft([q(r, z0), q(r * 0.75, z1)]); return }
    turn(wh, x, y, [[r * 0.75, z0], [r * 1.2, z0 + h * 0.36], [r * 0.55, z0 + h * 0.74], [r * 0.95, z1]], 5)
  }
  /** Parapet with balusters from a to b (floor points): kerb, handrail, `every` metres a baluster. */
  const rail = (a: V3, b: V3, o: { kerb?: number; h?: number; every?: number; w?: number; base?: number } = {}) => {
    const { kerb = 0.24, h = 1, every = S(0.44, 4), w = 0.26, base = -0.05 } = o, l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / every))
    if (hi) girder(wh, a, b, w, base, kerb); girder(wh, a, b, w + 0.06, h - 0.17, h, !hi)
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, p = [0, 1, 2].map((q) => a[q] + (b[q] - a[q]) * t); baluster(p[0], p[1], p[2] + (hi ? kerb - 0.04 : 0), p[2] + h - 0.14) }
  }
  const post = (x: number, y: number, z0: number, z1: number, h: number) => { block(wh, x - h, x + h, y - h, y + h, z0, z1); if (hi) block(wh, x - h - 0.05, x + h + 0.05, y - h - 0.05, y + h + 0.05, z1 - 0.12, z1 + 0.02) }
  const ball = (x: number, y: number, z: number, r = 0.21) => { if (hi) { turn(wh, x, y, [[r * 0.75, z], [r * 0.45, z + 0.12]], 7); orb(wh, x, y, z + 0.08 + r, r, 8, 4) } else turn(wh, x, y, [[0, z], [r * 1.15, z + r], [0, z + 2.1 * r]], 4) }
  // the roof balustrade stands over the walls
  { const I = 0.02, c: V3[] = PLAN.map(([x, y]): V3 => [x - Math.sign(x) * (0.15 + I), y - Math.sign(y) * (0.15 + I), 11.86])
    const urn = (x: number, y: number) => { const z = Z.rail; if (hi) turn(wh, x, y, [[0.17, z], [0.09, z + 0.09], [0.27, z + 0.24], [0.3, z + 0.4], [0.2, z + 0.58], [0, z + 0.72]], 7); else turn(wh, x, y, [[0, z - 0.1], [0.3, z + 0.3], [0, z + 0.72]], 4) }
    F.forEach((f, i) => {
      const a = c[i], b = c[(i + 1) % 4], ax = f === So ? [0.95, 3.35, 5.7, 8, 10.35, 2 * HX - 0.95] : f === N ? NORTH : LONG, at = (s: number): V3 => { const p = f.at(s, 11.86, -0.17); return [p[0], p[1], 11.86] }
      girder(wh, a, b, 0.4, -0.12, 0.3, true); girder(wh, a, b, 0.36, 0.92, 1.09, !hi)
      const P = [0.17, ...ax, f.w - 0.17]
      ax.forEach((s) => { const p = at(s), q = (z: number): V3[] => [[-0.19, -0.19], [0.19, -0.19], [0.19, 0.19], [-0.19, 0.19]].map(([a, b]): V3 => [p[0] + a, p[1] + b, z]); wh.loft([q(12.1), q(Z.rail + 0.01)]); if (hi) wh.cap(q(Z.rail + 0.01), true); urn(p[0], p[1]) })
      for (let k = 0; k < P.length - 1; k++) { const s0 = P[k] + 0.2, s1 = P[k + 1] - 0.2, n = hi ? Math.round((s1 - s0) / 0.5) : +(s1 - s0 > 1); for (let j = 0; j < n; j++) { const p = at(s0 + ((s1 - s0) * (j + 0.5)) / n); baluster(p[0], p[1], 12.12, 12.82, 0.12) } }
      block(wh, a[0] - 0.3, a[0] + 0.3, a[1] - 0.3, a[1] + 0.3, 11.75, Z.rail + 0.08)
    })
    // water spouts at the corners, iron with gilt-yellow heads
    PLAN.forEach(([x, y]) => { const u = Math.SQRT1_2, sx = Math.sign(x) * u, sy = Math.sign(y) * u, p = (d: number, z: number): V3 => [x + sx * d, y + sy * d, z]; limb(wd, p(0.6, 11.68), p(2.3, 12.2), 0.11, 0.07, S(6, 4)); limb(ye, p(2.25, 12.18), p(2.6, 12.32), 0.13, 0.1, S(6, 4)); if (hi) { limb(ye, p(2.55, 12.32), p(2.95, 12.5), 0.09, 0.02, 5); limb(ye, p(2.4, 12.25), [x + sx * 2.3 - sy * 0.25, y + sy * 2.3 + sx * 0.25, 12.5], 0.06, 0.02, 4); limb(ye, p(2.4, 12.25), [x + sx * 2.3 + sy * 0.25, y + sy * 2.3 - sx * 0.25, 12.5], 0.06, 0.02, 4); ribbon(wd, walls([[x + sx * 0.4, y + sy * 0.4], [x + sx * 2, y + sy * 2]])[0], [[-0.35, 10.35], [0.3, 10.95], [1.3, 11.88]], 0.06, -0.03, 0.03, true) } })
    // the four gods; each faces outwards over its corner
    const fig = (i: number, face: number, kind: 'apollo' | 'mercury' | 'minerva' | 'venus') => {
      const [x, y] = c[i], z = Z.rail + 0.08, C = Math.cos(face), D = Math.sin(face), P = (r: number, f: number, h: number): V3 => [x + D * -r + C * f, y + C * r + D * f, z + h], n = S(8, 4), m = S(6, 3) // r to the figure's left, f forward
      const el = (h: number, a: number, b: number, sh = 0, fw = 0): V3[] => range(n).map((k): V3 => P(sh + a * Math.cos((2 * Math.PI * k) / n), fw - b * Math.sin((2 * Math.PI * k) / n), h))
      const bodyOf = (R0: V3[][]) => { const R = hi || R0.length < 7 ? R0 : [R0[0], R0[2], R0[3], R0[4], R0[R0.length - 1]]; wh.loft(R); wh.cap(R[R.length - 1], true); wh.cap(R[0], false) }
      if (hi) block(wh, x - 0.3, x + 0.3, y - 0.3, y + 0.3, z - 0.02, z + 0.12)
      const robed = kind === 'minerva' || kind === 'venus'
      if (robed) bodyOf([el(S(0.1, -0.08), 0.27, 0.24), el(0.5, 0.25, 0.22), el(0.95, 0.25, 0.2, 0.03), el(1.18, 0.17, 0.14, 0.02), el(1.42, 0.22, 0.16), el(1.55, 0.22, 0.12), el(1.62, 0.08, 0.08), el(1.68, 0.07, 0.07)])
      else {
        if (!hi) limb(wh, P(0, 0, -0.08), P(0, 0, 0.98), 0.17, 0.2, 4); else { limb(wh, P(0.11, 0.02, 0.1), P(0.12, 0.06, 0.52), 0.07, 0.09, m); limb(wh, P(0.12, 0.06, 0.5), P(0.1, 0, 0.98), 0.09, 0.13, m); limb(wh, P(-0.12, -0.05, 0.1), P(-0.11, -0.02, 0.52), 0.07, 0.09, m); limb(wh, P(-0.11, -0.02, 0.5), P(-0.09, 0, 0.98), 0.09, 0.13, m) }
        bodyOf([el(0.86, 0.2, 0.14), el(1, 0.22, 0.15), el(1.18, 0.17, 0.13, 0.02), el(1.42, 0.24, 0.16), el(1.55, 0.24, 0.12), el(1.62, 0.08, 0.08), el(1.68, 0.07, 0.07)])
        if (hi) limb(wh, P(0.24, -0.12, 0.1), P(0.2, -0.12, 0.95), 0.13, 0.1, m) // the stump with the cloak over it
        if (hi) bodyOf([el(0.72, 0.24, 0.17, 0.05), el(0.98, 0.25, 0.18), el(1.06, 0.23, 0.17)])
      }
      orb(wh, ...P(0, 0.02, 1.8), S(0.125, 0.15), S(8, 4), S(5, 3))
      // arms: one hand on the hip, one with the attribute
      limb(wh, P(-0.25, 0, 1.5), P(-0.42, -0.04, 1.2), 0.075, 0.06, m); if (hi) limb(wh, P(-0.42, -0.04, 1.2), P(-0.24, 0.1, 1.04), 0.06, 0.05, m)
      if (kind === 'minerva') { limb(wh, P(0.25, 0, 1.5), P(0.4, 0.16, 1.28), 0.075, 0.06, m); limb(wh, P(0.4, 0.16, 1.28), P(0.4, 0.3, 1.55), 0.06, 0.05, m); limb(ye, P(0.42, 0.28, 0.35), P(0.38, 0.32, 2.15), 0.03, 0.025, 4); limb(wh, P(-0.16, 0.2, 0.75), P(-0.18, 0.27, 0.75), 0.3, 0.24, S(10, 6)); { const h = [el(1.84, 0.15, 0.17, 0, -0.02), el(1.98, 0.07, 0.12, 0, -0.03)]; wh.loft(h); wh.cap(h[1], true); wh.cap(h[0], false) } limb(wh, P(0, 0.14, 1.95), P(0, -0.2, 1.98), 0.07, 0.05, m); if (hi) { const g = walls([[P(0.38, 0.32, 0)[0], P(0.38, 0.32, 0)[1]], [P(0.9, 0.35, 0)[0], P(0.9, 0.35, 0)[1]]])[0]; ribbon(ye, g, [[0, z + 2.05], [0.18, z + 2.14], [0.34, z + 2.04], [0.5, z + 2.1]], 0.12, -0.02, 0.02, true) } }
      else { limb(wh, P(0.25, 0, 1.5), P(hi ? 0.4 : 0.36, 0.02, hi ? 1.2 : 0.98), 0.075, 0.06, m); if (hi) limb(wh, P(0.4, 0.02, 1.2), P(kind === 'apollo' ? 0.22 : 0.3, 0.22, 1.05), 0.06, 0.05, m) }
      if (kind === 'mercury') { wh.loft([el(S(1.86, 1.8), S(0.22, 0.27), S(0.22, 0.27), 0, 0.02), el(1.89, S(0.22, 0.27), S(0.22, 0.27), 0, 0.02), el(1.91, S(0.12, 0.2), S(0.12, 0.2), 0, 0.02), el(2.0, 0.09, 0.09, 0, 0.02)]); wh.cap(el(2.0, 0.09, 0.09, 0, 0.02), true); wh.cap(el(S(1.86, 1.8), S(0.22, 0.27), S(0.22, 0.27), 0, 0.02), false); if (hi) bodyOf([el(1.36, 0.27, 0.19, 0, -0.02), el(1.52, 0.27, 0.16, 0, -0.02), el(1.6, 0.13, 0.12)]) }
      if (kind === 'apollo' && hi) { limb(wh, P(0.05, 0.2, 1.08), P(0.42, 0.24, 0.95), 0.05, 0.05, 5); limb(wh, P(0.4, 0.2, 1.0), P(0.38, 0.12, 0.25), 0.09, 0.04, 6) }
      if (kind === 'venus' && hi) limb(wh, P(0, -0.1, 1.88), P(0, -0.16, 1.8), 0.09, 0.07, 6)
    }
    fig(3, -Math.PI / 2, 'apollo'); fig(0, -Math.PI / 2, 'mercury'); fig(2, Math.PI / 2, 'minerva'); fig(1, Math.PI / 2, 'venus') }

  // ---- the front to the Naschmarkt: portal between two bays each side
  { const c = HX, door = pane3(c, 1.35, FLOOR.platform + 0.1, 6.95, 0.68, S(10, 5)), ringOf = (w: number, r: number): Contour => pane3(c, w, FLOOR.platform, 6.95, r, S(10, 5))
    storey(So, SOUTH, [2.25, 4.55, 2 * HX - 4.55, 2 * HX - 2.25], hi ? [] : [])
    if (hi) { framed({ frame: wh, glass: wd }, So, 0.14, door, ringOf(1.75, 0.88), 0.1, 0.1); bar(wd, So, [c - 0.67, 6.7], [c + 0.67, 6.7], 0.12, 0.03, 0.12, 'e'); bar(wd, So, [c + 0.05, FLOOR.platform], [c + 0.05, 7.6], 0.1, 0.03, 0.11, 'et')
      box(wh, So, c - 1.32, c - 0.86, FLOOR.platform, 7.75, 0, 0.16); box(wh, So, c + 0.86, c + 1.32, FLOOR.platform, 7.75, 0, 0.16); plate(wh, So, [[c - 0.88, 6.95], ...range(11).map((i): XY => { const a = Math.PI * (1 - i / 10); return [c + 0.86 * Math.cos(a), 6.95 + 0.86 * Math.sin(a)] }), [c + 0.88, 6.95], [c + 0.88, 7.9], [c - 0.88, 7.9]], [], 0.15) }
    else { const o = rect(c - 1.3, c + 1.3, FLOOR.platform, 8); fill(wh, So, o, 0.12); reveal(wh, So, o, 0, o, 0.12); fill(wd, So, door, 0.32); reveal(wd, So, door, 0.12, door, 0.32) }
    for (const k of [-1, 1]) if (hi) { const x = c + k * 1.08; box(wh, So, x - 0.19, x + 0.19, FLOOR.platform, 7.72, 0.15, 0.36); box(wh, So, x - 0.24, x + 0.24, FLOOR.platform, 4.75, 0.15, 0.42); box(wh, So, x - 0.27, x + 0.27, 7.68, 7.8, 0.15, 0.46); for (const e of [-1, 1]) { const r = roundel(x + e * 0.19, 7.64, 0.09, 8); fill(wh, So, r, 0.45); reveal(wh, So, r, 0.1, r, 0.45) } }
    const out = (a: number, b: number, d: number): XY[] => [So.at(a, 0, 0), So.at(a, 0, d), So.at(b, 0, d), So.at(b, 0, 0)].map((v): XY => [v[0], v[1]])
    moulding(wh, out(c - 1.36, c + 1.36, 0.36), false, [[-0.3, 7.8], [0.02, 7.8], [0.02, 8.0], [0.12, 8.06], [0.12, 8.14], [-0.36, 8.16]])
    // attic with the city's arms, under two broken and one whole round pediment
    strip(wh, So, c - 1.36, c + 1.36, 8.1, 8.5, 0.24); if (hi) { strip(wh, So, c - 1.36, c - 0.62, 8.1, 8.52, 0.34); strip(wh, So, c + 0.62, c + 1.36, 8.1, 8.52, 0.34) }
    const seg = S(5, 2), arcOf = (x0: number, x1: number, zr: number, R: number, zc: number): XY[] => range(seg + 1).map((i): XY => { const x = x0 + ((x1 - x0) * i) / seg; return [c + x, zc + Math.sqrt(R * R - x * x) + zr] })
    for (const k of [-1, 1]) {
      const a = k < 0 ? c - 1.62 : c + 0.62, b = a + 1; if (hi) moulding(wh, out(a, b, 0.36), false, [[-0.2, 8.5], [0.02, 8.52], [0.16, 8.64], [0.16, 8.74], [-0.36, 8.76]]); else strip(wh, So, a, b, 8.5, 8.76, 0.5)
      const L = k < 0 ? arcOf(-1.62, -0.66, 0, 1.75, 8.1) : arcOf(0.66, 1.62, 0, 1.75, 8.1); ribbon(wh, So, L, 0.2, -0.08, 0.5); const under: Contour = [...L.map((p): XY => [p[0], p[1] - 0.08])].reverse(); const base: Contour = [[k < 0 ? c - 1.62 : c + 0.66, 8.74], [k < 0 ? c - 0.66 : c + 1.62, 8.74], ...under]; plate(wh, So, base, [], 0.26)
      strip(wh, So, c + k * 0.72 - 0.14, c + k * 0.72 + 0.14, 8.74, 9.72, 0.3); if (hi) box(wh, So, c + k * 0.72 - 0.2, c + k * 0.72 + 0.2, 9.28, 9.46, 0.2, 0.38)
      const u = So.at(c + k * 1.1, 0, 0.26); if (hi) block(wh, u[0] - 0.13, u[0] + 0.13, u[1] - 0.13, u[1] + 0.13, 8.9, 9.12); if (hi) turn(wh, u[0], u[1], [[0.1, 9.12], [0.21, 9.32], [0.17, 9.48], [0.09, 9.56], [0.16, 9.7], [0, 9.86]], 7)
    }
    moulding(wh, out(c - 1.0, c + 1.0, 0.3), false, hi ? [[-0.2, 9.7], [0.02, 9.72], [0.14, 9.84], [0.14, 9.92], [-0.3, 9.94]] : [[-0.2, 9.7], [0.14, 9.84], [0.14, 9.92], [-0.3, 9.94]])
    { const L = arcOf(-1.14, 1.14, 0, 1.55, 8.92), under: XY[] = L.map((p): XY => [p[0], p[1] - 0.08]).reverse(); ribbon(wh, So, L, 0.18, -0.08, 0.5); plate(wh, So, [[c - 1.1, 9.9], [c + 1.1, 9.9], ...under], [], 0.24)
      const v = So.at(c, 0, 0.32); if (hi) { turn(wh, v[0], v[1], [[0.12, 10.48], [0.1, 10.6], [0.24, 10.78], [0.12, 10.95], [0.2, 11.1], [0, 11.3]], 8); for (const k of [-1, 1]) ribbon(wh, So, [[c + k * 0.12, 10.86], [c + k * 0.36, 10.72], [c + k * 0.5, 10.52], [c + k * 0.72, 10.42]], 0.17, 0.2, 0.42) } else turn(wh, v[0], v[1], [[0.3, 10.45], [0.18, 10.9], [0, 11.3]], 5) }
    // the arms: oval shield, helmet, blue mantling, plumes, two putti
    const oval = (rx: number, rz: number, z: number, n: number): Contour => range(n).map((i): XY => [c + rx * Math.cos((2 * Math.PI * i) / n), z + rz * Math.sin((2 * Math.PI * i) / n)])
    const sh = oval(0.34, 0.42, 8.64, S(14, 8)); fill(ye, So, sh, 0.56); reveal(ye, So, sh, 0.24, sh, 0.56)
    if (hi) {
      for (const s of [0.09, 0.21]) { const h = 0.42 * Math.sqrt(1 - (s / 0.34) ** 2) - 0.07; strip(bl, { ...So, at: (a, z, d) => So.at(a, z, d + 0.55) }, c + s - 0.035, c + s + 0.035, 8.64 - h, 8.64 + h, 0.07) }
      ribbon(wd, So, [[c - 0.2, 8.36], [c - 0.12, 8.52], [c - 0.17, 8.7], [c - 0.1, 8.88]], 0.12, 0.55, 0.63); ribbon(wd, So, [[c - 0.12, 8.7], [c - 0.25, 8.76]], 0.06, 0.55, 0.62); ribbon(wd, So, [[c - 0.14, 8.52], [c - 0.05, 8.42]], 0.06, 0.55, 0.62)
      for (const k of [-1, 1]) { for (const [q, w, d] of [[[[0.12, 9.2], [0.36, 9.28], [0.56, 9.16], [0.46, 9.02]], 0.2, 0.5], [[[0.2, 9.08], [0.44, 8.98], [0.58, 8.84], [0.42, 8.74]], 0.2, 0.46]] as [XY[], number, number][]) ribbon(bl, So, q.map(([a, z]): XY => [c + k * a, z]), w, 0.2, d)
        ribbon(ye, So, [[0.05, 9.28], [0.16, 9.55], [0.32, 9.6], [0.36, 9.44]].map(([a, z]): XY => [c + k * a, z]), 0.13, 0.24, 0.44)
        const P = (a: number, z: number, d: number) => So.at(c + k * a, z, d); limb(wh, P(0.5, 8.34, 0.42), P(0.47, 8.66, 0.42), 0.12, 0.1, 6); orb(wh, ...P(0.45, 8.84, 0.46), 0.1, 7, 4); limb(wh, P(0.48, 8.3, 0.46), P(0.28, 8.2, 0.55), 0.08, 0.05, 5); limb(wh, P(0.45, 8.66, 0.48), P(0.32, 8.5, 0.6), 0.05, 0.04, 5); limb(wh, P(0.56, 8.6, 0.36), P(0.66, 8.78, 0.3), 0.07, 0.03, 4) }
      ribbon(bl, So, [[c, 9.26], [c, 9.74]], 0.2, 0.24, 0.48); { const v = So.at(c, 9.18, 0.44); orb(ye, v[0], v[1], 9.18, 0.12, 8, 5) }
    } else { const m: Contour = [[c - 0.55, 8.85], [c + 0.55, 8.85], [c + 0.5, 9.3], [c, 9.7], [c - 0.5, 9.3]]; fill(bl, So, m, 0.46); reveal(bl, So, m, 0.24, m, 0.46) } }

  // ---- the double stairs of 1905-1907
  const O = (out: number) => WS - out, PX = 2.05, IX = 4.75, OX = 6.95, PD = 2.6, FD = 2.2, FOOT = 6.55
  const solid = (p: Part, pts: XY[], z1: number, side = true, z0 = 0) => { const f = walls(pts, true); if (side) for (const g of f) quad(p, g.at(0, z0, 0), g.at(g.w, z0, 0), g.at(g.w, z1, 0), g.at(0, z1, 0)); fillTop(p, pts, z1) }
  const fillTop = (p: Part, pts: XY[], z: number) => { for (let i = 1; i < pts.length - 1; i++) tri(p, [pts[0][0], pts[0][1], z], [pts[i][0], pts[i][1], z], [pts[i + 1][0], pts[i + 1][1], z]) }
  { // platform with the arched door below it
    const f = walls([[-PX, O(PD)], [PX, O(PD)]])[0], c = PX, d = pane3(c, 1.5, FLOOR.yard, 2.25, 0.75, S(10, 5))
    plate(wh, f, rect(0, f.w, 0, FLOOR.platform), hi ? [framed({ frame: wh, glass: wd }, f, 0, d, pane3(c, 2, FLOOR.yard - 0.02, 2.25, 1.02, 10), 0.35, 0.08)] : [])
    if (hi) { bar(wd, f, [c + 0.05, FLOOR.yard], [c + 0.05, 2.25], 0.1, -0.35, -0.26, 'e'); bar(wd, f, [c - 0.75, 2.2], [c + 0.75, 2.2], 0.12, -0.35, -0.25, 'e'); strip(wh, f, c - 0.17, c + 0.17, 2.95, 3.4, 0.16) } else pane(wd, f, d, 0, 0.1)
    for (const k of [-1, 1]) { const g = k > 0 ? walls([[PX, O(PD)], [PX, WS]])[0] : walls([[-PX, WS], [-PX, O(PD)]])[0]; plate(wh, g, rect(0, g.w, 0, FLOOR.platform)); if (hi) turn(wh, k * PX, O(PD - 0.1), [[0.36, 0], [0.36, FLOOR.platform + 0.02], [0.43, FLOOR.platform + 0.04], [0.43, FLOOR.platform + 0.2], [0.3, FLOOR.platform + 0.22], [0.3, 5.4], [0.38, 5.42], [0.38, 5.55], [0, 5.56]], 12); else post(k * PX, O(PD - 0.1), 0, 5.5, 0.32) ; ball(k * PX, O(PD - 0.1), 5.55, 0.22) }
    fillTop(wh, [[-PX, O(PD)], [PX, O(PD)], [PX, WS], [-PX, WS]], FLOOR.platform)
    if (hi) moulding(wh, [[-PX, O(PD)], [PX, O(PD)]], false, [[0, 4.16], [0.12, 4.24], [0.12, 4.42], [0, 4.44]])
    rail([-PX + 0.25, O(PD - 0.15), FLOOR.platform], [PX - 0.25, O(PD - 0.15), FLOOR.platform], { h: 1.05 }) }
  for (const k of [-1, 1]) {
    const X = (x: number) => k * x, order = (p: XY[]): XY[] => (k > 0 ? p : [...p].reverse())
    // upper flight along the front
    const n = 12, dx = (IX - PX) / n, dz = (FLOOR.platform - FLOOR.landing) / n
    const front = k > 0 ? walls([[PX, O(FD)], [IX, O(FD)]])[0] : walls([[-IX, O(FD)], [-PX, O(FD)]])[0], u = (x: number) => (k > 0 ? x - PX : IX - x)
    const line: Contour = k > 0 ? [[u(PX), 0], [u(IX), 0], [u(IX), FLOOR.landing + 0.1], [u(PX), FLOOR.platform + 0.1]] : [[u(IX), 0], [u(PX), 0], [u(PX), FLOOR.platform + 0.1], [u(IX), FLOOR.landing + 0.1]]
    { const c = u(3.35), eye = roundel(c, 1.55, 0.3, 12); plate(wh, front, line, hi ? [framed({ frame: wh, glass: gl }, front, 0, eye, roundel(c, 1.55, 0.44, 12), 0.25, 0.07)] : []); if (!hi) { const q = roundel(c, 1.55, 0.32, 6); fill(gl, front, q, 0.1); reveal(gl, front, q, 0, q, 0.1) } }
    const step = (p: [number, number], q: [number, number], z0: number, z1: number, along: 'x' | 'y') => { // tread at z1 from p to q, riser at its lower end
      const [x0, y0] = p, [x1, y1] = q, L = Math.min(x0, x1), R = Math.max(x0, x1), A = Math.min(y0, y1), B = Math.max(y0, y1); quad(wh, [L, A, z1], [R, A, z1], [R, B, z1], [L, B, z1])
      if (along === 'x') { const x = X(1) > 0 ? R : L; if (k > 0) quad(wh, [x, A, z0], [x, B, z0], [x, B, z1], [x, A, z1]); else quad(wh, [x, B, z0], [x, A, z0], [x, A, z1], [x, B, z1]) } else quad(wh, [L, A, z0], [R, A, z0], [R, A, z1], [L, A, z1]) }
    if (hi) for (let i = 0; i < n; i++) { const z1 = FLOOR.platform - dz * (i + 1) + dz; if (i) step([X(PX + dx * i), O(FD - 0.02)], [X(PX + dx * (i + 1)), WS], z1 - dz, z1, 'x'); else step([X(PX), O(FD - 0.02)], [X(PX + dx), WS], z1 - dz, z1, 'x') }
    else { const q: V3[] = [[X(PX), O(FD), FLOOR.platform], [X(IX), O(FD), FLOOR.landing], [X(IX), WS, FLOOR.landing], [X(PX), WS, FLOOR.platform]]; if (k < 0) q.reverse(); quad(wh, q[0], q[1], q[2], q[3]) }
    rail([X(PX + 0.3), O(FD - 0.13), FLOOR.platform - 0.12], [X(IX), O(FD - 0.13), FLOOR.landing + 0.06], { kerb: 0.3, h: 1.08 })
    // corner landing, with a door under it to the street
    const lp = order([[X(IX), O(FD)], [X(OX), O(FD)], [X(OX), WS], [X(IX), WS]]); fillTop(wh, lp, FLOOR.landing)
    const outer = k > 0 ? walls([[OX, O(FOOT)], [OX, WS]])[0] : walls([[-OX, WS], [-OX, O(FOOT)]])[0], v = (o: number) => (k > 0 ? FOOT - o : o)
    const og: Contour = k > 0 ? [[0, 0], [v(0), 0], [v(0), FLOOR.landing + 0.1], [v(FD), FLOOR.landing + 0.1], [0, FLOOR.yard + 0.1]] : [[0, 0], [v(FOOT), 0], [v(FOOT), FLOOR.yard + 0.1], [v(FD), FLOOR.landing + 0.1], [0, FLOOR.landing + 0.1]]
    { const a = Math.min(v(0.45), v(1.35)), dr = rect(a, a + 0.9, 0.62, 2.3); plate(wh, outer, og, hi ? [dr] : []); if (hi) { reveal(wh, outer, dr, 0, dr, -0.35); fill(wd, outer, dr, -0.35) } else pane(wd, outer, dr, 0, 0.1) }
    const innerW = k > 0 ? walls([[IX, O(FD)], [IX, O(FOOT)]])[0] : walls([[-IX, O(FOOT)], [-IX, O(FD)]])[0]
    plate(wh, innerW, k > 0 ? [[0, 0], [innerW.w, 0], [innerW.w, FLOOR.yard + 0.1], [0, FLOOR.landing + 0.1]] : [[0, 0], [innerW.w, 0], [innerW.w, FLOOR.landing + 0.1], [0, FLOOR.yard + 0.1]])
    // lower flight to the yard
    const m = 14, dy = (FOOT - FD) / m, hz = (FLOOR.landing - FLOOR.yard) / m
    if (hi) for (let i = 0; i < m; i++) { const z1 = FLOOR.landing - hz * i; step([X(IX + 0.02), O(FD + dy * (i + 1))], [X(OX - 0.02), O(FD + dy * i)], z1 - hz, z1, 'y') }
    else { const q: V3[] = [[X(IX), O(FOOT), FLOOR.yard], [X(OX), O(FOOT), FLOOR.yard], [X(OX), O(FD), FLOOR.landing], [X(IX), O(FD), FLOOR.landing]]; if (k < 0) q.reverse(); quad(wh, q[0], q[1], q[2], q[3]) }
    for (const x of [IX + 0.13, OX - 0.13]) { rail([X(x), O(FD + 0.12), FLOOR.landing + 0.06], [X(x), O(FOOT - 0.15), FLOOR.yard + 0.12], { kerb: 0.3, h: 1.08 }); post(X(x), O(FOOT - 0.12), 0, 2.05, 0.2); ball(X(x), O(FOOT - 0.12), 2.07); post(X(x), O(FD - 0.1), FLOOR.landing - 0.3, 3.75, 0.2); ball(X(x), O(FD - 0.1), 3.77) }
    rail([X(OX - 0.13), WS + 0.1, FLOOR.landing], [X(OX - 0.13), O(FD - 0.28), FLOOR.landing], { h: 1.05 })
  }
  { // the yard: a low terrace behind a balustrade that bows out towards Goethe
    const A: XY[] = [[-OX, O(9.1)], [-3.6, O(10.05)], [0, O(10.4)], [3.6, O(10.05)], [OX, O(9.1)]], pts: XY[] = [...A, [OX, O(FOOT)], [IX, O(FOOT)], [IX, O(FD)], [PX, O(FD)], [-PX, O(FD)], [-IX, O(FD)], [-IX, O(FOOT)], [-OX, O(FOOT)]]
    const f = walls([...A, [OX, O(FOOT)], [-OX, O(FOOT)]], true); f.forEach((g, i) => { if (i !== 5) quad(wh, g.at(0, 0, 0), g.at(g.w, 0, 0), g.at(g.w, FLOOR.yard, 0), g.at(0, FLOOR.yard, 0)) })
    fillTop(wh, [...A, [OX, O(FOOT)], [-OX, O(FOOT)]], FLOOR.yard); fillTop(wh, [[-IX, O(FOOT)], [IX, O(FOOT)], [IX, O(FD)], [-IX, O(FD)]], FLOOR.yard); void pts
    const B = A.map(([x, y]): XY => [x - Math.sign(x) * 0.17, y + 0.17]), z = FLOOR.yard
    B.forEach(([x, y], i) => { post(x, y, 0.1, z + 1.2, 0.2); ball(x, y, z + 1.22, 0.24); if (i) { const [a, b] = B[i - 1], l = Math.hypot(x - a, y - b), q = (t: number): V3 => [a + ((x - a) * t) / l, b + ((y - b) * t) / l, z]; rail(q(0.18), q(l - 0.18), { kerb: 0.42, h: 1.15, every: S(0.46, 2) }) } })
    for (const k of [-1, 1]) { const x = k * (OX - 0.17); rail([x, O(8.75), z], [x, O(8.05), z], { kerb: 0.42, h: 1.15, every: S(0.46, 2) }); post(x, O(7.9), 0.1, z + 1.2, 0.18); ball(x, O(7.9), z + 1.22)
      for (const [d, h] of [[0.4, 0.66]]) { const a = Math.min(k * OX, k * (OX + d)); block(wh, a, a + d, O(7.75), O(FOOT + 0.02), 0, h) } } }
  if (hi) for (const [x, y] of PLAN) if (y !== 0) { const f = x < 0 ? W : E, s = (x < 0) === (y > 0) ? 0.2 : f.w - 0.2; box(wh, f, s - 0.07, s + 0.07, 0.1, 10.5, 0.1, 0.26); box(wh, f, s - 0.07, s + 0.07, 10.4, 11.6, 0.1, 0.6) }

  // Night (Aagnverglaser, 2025): white and yellow stonework floodlit from the ground, strongest at the Salzgässchen, the balustrade fainter.
  const lit = ([, y, z]: V3, n: V3) => (z > 11.7 ? 0.42 : n[2] > 0.6 ? 0.2 : z < 4.4 && y > 4 && y < 9.3 && Math.abs(n[2]) < 0.5 ? 0.35 : 0.5 + 0.25 * Math.max(0, n[1]))
  return [
    { part: wh, material: { ...finish('leipzig-white-limewash', 0xebe8df), floodlight: lit } },
    { part: fi, material: { ...finish('leipzig-grey-green', 0xaeb4aa), floodlight: ([, , z]: V3, n: V3) => (z > 11.7 ? 0.05 : 0.45 + 0.2 * Math.max(0, n[1])) } },
    { part: ye, material: { ...finish('leipzig-ochre-ornament', 0xe6bb4c), floodlight: lit } },
    { part: gl, material: { ...PALETTE.window, color: 0x565a5c } },
    { part: wd, material: finish('leipzig-brown-oak', 0x4e4541) },
    { part: bl, material: { ...finish('leipzig-heraldic-blue', 0x3a5fae), floodlight: () => 0.45 } },
  ]
}

/** Takes the faces that look straight down at the foot of the capitals (z 9.9) out of the part. */
function undersides(w: Part) {
  const pos: number[] = [], nrm: number[] = [], uv: number[] = []
  for (let i = w.pos.length - 9; i >= 0; i -= 9) if (w.nrm[i + 1] < -0.99 && [1, 4, 7].every((k) => Math.abs(w.pos[i + k] - 9.9) < 0.005)) { pos.push(...w.pos.splice(i, 9)); nrm.push(...w.nrm.splice(i, 9)); uv.push(...w.uv.splice((i / 9) * 6, 6)) }
  return { w, pos, nrm, uv }
}

/** `cullHidden`, but panes stay: their few sample points can all sit behind a glazing bar. */
function cull(parts: ReturnType<typeof build>, step: number): number {
  const g = parts.find((p) => p.material.name === 'window')!.part, keep = [g.pos, g.nrm, g.uv].map((a) => [...a]), n = g.triangles, under = step > 0.5 ? undersides(parts.find((p) => p.material.name === 'leipzig-white-limewash')!.part) : null, gone = cullHidden(parts, step), back = n - g.triangles
  ;[g.pos, g.nrm, g.uv].forEach((a, i) => { a.length = 0; for (const x of keep[i]) a.push(x) })
  // and so do the undersides of the low model's capitals, which are looked at from the street
  if (under) under.w.pos.push(...under.pos), under.w.nrm.push(...under.nrm), under.w.uv.push(...under.uv)
  return gone - back - (under ? under.pos.length / 9 : 0)
}

if (import.meta.main) {
  const only = process.env.ONLY // ONLY=low or detail writes one file; OPEN=1 skips the last step
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-alte-boerse.glb', 6400, 247e3], [true, 'leipzig-alte-boerse.detail.glb', 38000, 1.45e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), all = n(), gone = process.env.OPEN ? 0 : cull(parts, hi ? 0.3 : 0.6), size = () => writeGlb('Alte Handelsboerse Leipzig', parts), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, all, 'drawn,', gone, 'hidden ones out,', t0, 'before closing,', n(), 'triangles,', (b0 / 1000).toFixed(0), '->', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
