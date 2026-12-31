/**
 * Hahnentorburg, Köln: the western gate of the medieval city wall at Rudolfplatz. Two half-round towers of basalt
 * below and tuff above face the field (west); a square, crenellated block over the open passage faces the town (east).
 *
 *   bun generators/cologne-hahnentorburg.ts   (OPEN=1: skip closing the backs)
 *
 * Frame: anchor 6.9401697, 50.936413, bearing 278.3; +y is the field side (west), +x north, z = 0 is 52.1 m a.s.l.
 *
 * Measured: the plan from OSM way 50997849, the orthophoto (the slanting town sides of both towers) and the plans of
 * 1882 (Kölner Thorburgen und Befestigungen, plates 28-30); heights of roofs, merlons, turret, annexe and flagpole
 * from the NRW surface model; storeys, windows, slits, arches, piers, merlons, shield, turret, annexe and the large
 * window from photographs with solved or scaled cameras (f2, t3, t4).
 * Estimated: the north side of the middle block and the timber end wall of the annexe (a photo of 2026 shows only its
 * edge; until 2017 a bridge joined it), the passage's vault, the division of the large window behind trees, the
 * height of the northern flagpole (taken from the southern one).
 * Night: only the field side is floodlit. The night photo shows that side alone, so the town side is left unlit.
 * Invented: where each single basalt boulder and rustic block lies (the pattern follows the photos).
 * Left out: flags, lettering, the club arms' design, brick patches, joints, the utility box.
 *
 * Photos (Wikimedia Commons):
 *   Cölner Thorburgen und Befestigungen 1180 - 1882, Blatt 28, 29, 30: Architecten- und Ingenieur-Verein, PD
 *   Hahnentorburg Köln - 2007 (f2), Hahnentorburg nach Abriss Verbindungsbrücke-1519, -1522, -1523 (t3),
 *     Rudolfplatz und Hahnentorburg - Rückseite-9708: Raimond Spekking, CC BY-SA 4.0
 *   Hahnentorburg Ostseite, Köln-7178 (t4), Hahnentorburg Köln - Ostseite (3309-11), Hahnentorburg Köln - Wappen:
 *     Raimond Spekking, CC BY-SA 3.0
 *   Hahnentorburg- (2026): Yair-haklai, CC BY-SA 4.0
 *   Rudolfplatz Weihnachtsmarkt 2014 Hahnentorburg (night, field side): Geolina163, CC BY-SA 4.0
 * Geobasis NRW: DOM, DGM, DOP, LoD2 (dl-de/zero-2-0).
 */
import { closeUp, roomFor } from './close-backs'
import { beam, bent, boulders, cobbles, crest, cut, flat, gateArch, groinVault, around, lift, quoins, random, slab, slit, vaultEnd, voussoirs } from './cologne-eigelsteintorburg'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'cologne-hahnentorburg'
const LIFT = 0.2
/** The two half-round towers: centres; radius of the three storeys. */
const TN: XY = [9.0, 3.35], TS: XY = [-7.85, 3.2], R = [5.1, 4.65, 4.35], L1 = 9.3, L2 = 14.2, FOOT = 19.05
/** The straight town sides of the towers follow the old city wall, 9 degrees off the gate. */
const YN = (x: number) => -0.2 + (x - 5.05) * 0.172, YS = (x: number) => 0.35 + (x + 12.6) * 0.148
const XS = -4.15, XN = 5.05, YT = -6.75, YF = 2.1, AX = 0.41

function build(hi: boolean) {
  const tuff = new Part(), stone = new Part(), dark = new Part(), win = new Part(), wood = new Part(), zinc = new Part()
  const rnd = random(23), S = (n: number, low: number) => (hi ? n : low), rad = Math.PI / 180
  const W = { wall: tuff, glass: win }, lip = hi ? 0.09 : 0, over = hi ? 0.07 : 0

  // ================ the towers
  for (const north of [true, false]) {
    const [cx, cy] = north ? TN : TS, Y = north ? YN : YS
    // angles from the outer end of the town side (north) or from the gate (south); merlons every 32 degrees
    const m0 = north ? 0 : 20.4, first = north ? 10.25 : -18, last = north ? 197 : 170.2
    const cuts: number[] = [first], up: boolean[] = [], mid: number[] = []
    for (let k = north ? 1 : 0; ; k++) { const a = m0 - 10.25 + k * 32, b = a + 20.5; if (a >= last) { if (cuts[cuts.length - 1] < last - 0.1) { mid.push((cuts[cuts.length - 1] + last) / 2); cuts.push(last); up.push(false) } break } mid.push((cuts[cuts.length - 1] + a) / 2); cuts.push(a); up.push(false); const e = Math.min(b, last); mid.push((a + e) / 2); cuts.push(e); up.push(true); if (b >= last) break }
    // the end of the round part runs straight to the corner of the town side
    const ring = (r: number, z: number): XY[] => {
      const A = cuts.map((g): XY => [cx + r * Math.cos(g * rad), cy + r * Math.sin(g * rad)]), x = north ? cx + r : cx - r, c: XY = [x, Y(x)], t = (north ? A[0] : A[A.length - 1])[1]
      const s: XY[] = [c, [x, c[1] + (t - c[1]) * 0.46], [x, c[1] + (t - c[1]) * 0.76]]
      return north ? [...s, ...A] : [...A, ...s.reverse()]
    }
    const ups = north ? [true, false, true, ...up] : [...up, true, false, true], mids = north ? [-90, -60, -30, ...mid] : [...mid, 210, 240, 270]
    const F = R.map((r) => bent(ring(r, 0)))
    const at = (list: number[], g: number) => list.some((a) => Math.abs(a - g) < 6)
    F[0].forEach((f, i) => {
      const g = mids[i], holes: Contour[] = [], c = f.w / 2, tall = !north && at([100.4], g) ? 1 : 0
      const lowSlit = north ? at([48, 142], g) : at([112, 52.4], g)
      if (tall) holes.push(slit({ wall: stone, dark }, f, c, 6.4, 7.8, 0.3, 0.3))
      if (lowSlit) holes.push(slit({ wall: stone, dark }, f, c, 4.3, 5.25, 0.3, 0.3, hi))
      K.plate(stone, f, K.whole(f, 0, L1 - 0.3), holes)
      // pale coping over the boulders, then the slope back to the storey above
      const u = F[1][i], q = (a: Facet, s: number, z: number, d: number) => a.at(s, z, d)
      const u0 = hi ? 0.09 : 0; K.plain(stone, f, L1 - 0.3, L1 - 0.02, u0); if (hi) K.quad(stone, q(f, f.l(0), L1 - 0.3, 0), q(f, f.r(0), L1 - 0.3, 0), q(f, f.r(0.09), L1 - 0.3, 0.09), q(f, f.l(0.09), L1 - 0.3, 0.09))
      K.quad(stone, q(f, f.l(u0), L1 - 0.02, u0), q(f, f.r(u0), L1 - 0.02, u0), q(u, u.w, L1 + 0.22, 0), q(u, 0, L1 + 0.22, 0))
      if (hi && i === (north ? 0 : F[0].length - 1)) { const e = north ? 0 : f.w, c4 = [q(f, e, L1 - 0.3, 0), q(f, e, L1 - 0.3, 0.09), q(f, e, L1 - 0.02, 0.09), q(f, e, L1, 0)]; if (north) K.quad(stone, c4[0], c4[1], c4[2], c4[3]); else K.quad(stone, c4[3], c4[2], c4[1], c4[0]) }
      const sz: [number, number] | null = tall ? [6.0, 8.2] : lowSlit ? [3.95, 5.6] : null
      const plaque = north && g > 58 && g < 70
      const free = (a: number, b: number, z0: number, z1: number) => !(sz && z1 > sz[0] && z0 < sz[1] && b > c - 0.42 && a < c + 0.42) && !(plaque && z1 > 1.95 && z0 < 3.25)
      if (hi && sz) for (const s of [-1, 1]) for (let k = 0; k < Math.round((sz[1] - sz[0]) / 0.42); k++) { const z = sz[0] + k * 0.42, w = k % 2 ? 0.34 : 0.24, x = c + s * 0.17; slab(stone, f, K.rect(Math.min(x, x + s * w), Math.max(x, x + s * w), z + 0.02, z + 0.4), 0, 0.08) }
      if (plaque) slab(wood, f, K.rect(c - 0.62, c + 0.62, 2.05, 3.15), 0, 0.12)
      if (hi && plaque) { slab(zinc, f, K.ngon(c, 2.75, 0.24, 8).map(([x, z]): XY => [x, z]), 0.12, 0.19) }
      if (hi) boulders(dark, f, 0.06, L1 - 0.38, rnd, { row: 0.63, len: 0.5, gap: 0.08, corners: 6, tight: true, out: 0.1, free }); else cobbles(dark, f, 0.06, L1 - 0.33, rnd, { row: 0.74, len: 0.8, out: 0.1, sunk: 0.036, free })
    })
    // middle and upper storey: round-headed windows in the old southern tower, one slit in the rebuilt northern one
    const lights = [84.4 + 32, 84.4, 52.4, 84.4 + 64, 20.4]
    F[1].forEach((f, i) => {
      const holes: Contour[] = []; if (!north && at(lights, mids[i])) holes.push(K.window(W, f, 0, { c: f.w / 2, w: 0.72, z0: 10.3, zs: 11.4, seg: S(8, 3), depth: hi ? 0.35 : 0.15 }))
      K.plate(tuff, f, K.whole(f, L1 + 0.22, L2), holes)
      const u = F[2][i]; K.quad(stone, f.at(0, L2, 0), f.at(f.w, L2, 0), u.at(u.w, L2 + 0.24, 0), u.at(0, L2 + 0.24, 0))
    })
    F[2].forEach((f, i) => {
      const holes: Contour[] = []
      if (!north && at(lights, mids[i])) holes.push(K.window(W, f, 0, { c: f.w / 2, w: 0.62, z0: 14.8, zs: 15.8, seg: S(8, 3), depth: hi ? 0.35 : 0.15 }))
      if (hi && north && at([112], mids[i])) holes.push(slit({ wall: tuff, dark }, f, f.w / 2, 15.6, 16.5, 0.16))
      K.plate(tuff, f, K.whole(f, L2 + 0.24, FOOT), holes)
    })
    // ---- the straight town side, one plane through all storeys
    const x0 = north ? XN - 0.3 : cx - R[2], x1 = north ? cx + R[2] : XS + 0.3, g = flat([x0, Y(x0)], [x1, Y(x1)]), k = g.w / (x1 - x0), s = (x: number) => (x - x0) * k
    const edge = north ? [[R[0], 0], [R[0], L1], [R[1], L1 + 0.22], [R[1], L2], [R[2], L2 + 0.24], [R[2], FOOT]].map(([r, z]): XY => [s(cx + r), z]) : [[R[2], FOOT], [R[2], L2 + 0.24], [R[1], L2], [R[1], L1 + 0.22], [R[0], L1], [R[0], 0]].map(([r, z]): XY => [s(cx - r), z])
    const outline: Contour = north ? [[0, 0], ...edge, [0, FOOT]] : [[g.w, 0], [g.w, FOOT], ...edge], holes: Contour[] = []
    if (north) {
      // barred archway below, the big modern window above it
      const c = s(9.85), gate = K.arch(c, 4.1, 0.0, 4.35, S(14, 6)); K.reveal(tuff, g, gate, 0, gate, -0.7, false)
      const top = around(gate, [[edge[0][0], 0], ...edge.slice(1), [0, FOOT], [0, 0]]), a = s(6.0), b = s(11.9)
      // two plates, split at the foot of the window, so that its hole stays clear of the archway
      const Z = 8.4, low = cut(top, 1, Z, -1), high = cut(top, 1, Z, 1); K.plate(tuff, g, low); K.plate(tuff, g, high)
      K.fill(dark, g, gate, -0.7)
      const n = S(17, 6), bw = S(0.09, 0.3); for (let i = 0; i < n; i++) { const x = c - 1.95 + (3.9 * (i + 0.5)) / n, h = 4.35 + Math.sqrt(Math.max(0, 2.05 ** 2 - (x - c) ** 2)); K.bar(zinc, g, [x + bw / 2, 0], [x + bw / 2, h - 0.05], bw, -0.55, -0.42) }
      if (hi) for (const z of [2.2, 4.35]) K.bar(zinc, g, [c - 2.05, z], [c + 2.05, z], 0.12, -0.55, -0.36)
      if (hi) for (const [e, w] of [[0, 0.55]]) voussoirs([tuff], g, gate, K.arch(c, 4.1 + 2 * w, 0, 4.35, S(14, 6)), e, 0.07)
      // the window stands out a little as a glass box in a dark frame
      slab(win, g, K.rect(a, b, Z, 19.2), 0, 0.3); const fr = (u: number, v: number, z0: number, z1: number, o = 0.42) => slab(dark, g, K.rect(u, v, z0, z1), 0.2, o)
      fr(a - 0.09, b + 0.09, Z - 0.12, Z + 0.1); fr(a - 0.09, b + 0.09, 19.1, 19.32)
      const cols = S(4, 3); for (let i = 0; i <= cols; i++) { const x = a + ((b - a) * i) / cols; fr(x - (i ? 0.06 : 0.09), x + (i < cols ? 0.06 : 0.09), Z + 0.1, 19.1, 0.4) }
      for (const z of hi ? [10.4, 11.7, 13.9, 15.2, 17.4] : [11.7, 15.2]) fr(a - 0.09, b + 0.09, z, z + 0.12, 0.38)
      ;(hi ? boulders : cobbles)(dark, g, 0.1, 7.9, rnd, { row: S(0.55, 0.62), len: 0.6, gap: 0.09, corners: 6, tight: true, s0: s(12.75), s1: s(14.05), out: 0.1 })
    } else {
      for (const [x, z0, z1] of [[-9.95, 14.1, 17.0], [-7.75, 13.75, 16.6]]) { const h = K.arch(s(x), 1.0, z0, z1 - 0.5, S(10, 3)); holes.push(hi ? K.sink(tuff, g, h, 0, 0.18, [], stone) : K.sink(tuff, g, h, 0, 0.12, [], stone)) }
      K.plate(tuff, g, outline, holes)
      if (hi) slab(dark, flat([cx - R[2], 3.0], [cx - R[2], 0.6]), K.rect(0.9, 1.06, 15.2, 16.3), 0, 0.06)
    }
    // ---- battlements all round, roof, flagpole
    const xa = north ? XN - 0.25 : cx - R[2], xb = north ? cx + R[2] : XS + 0.35, chordCuts = north ? [xa, 12.1, xb] : [xa, -10.95, -10.1, -8.55, -7.7, -6.2, xb], chord = chordCuts.map((x): XY => [x, Y(x)])
    const chordUp = north ? [false, true] : [true, false, true, false, true, false], T = 20.45, G = north ? 19.6 : 19.45, flatTop = 19.6
    const line = north ? [...chord.slice(0, -1), ...ring(R[2], 0)] : [...ring(R[2], 0), ...chord.slice(1)], rim = ups.map((u) => (u ? T : G)), top = north ? [flatTop, T, ...rim] : [...rim, ...chordUp.map((u) => (u ? T : G))]
    crest({ wall: tuff, cap: dark }, line, top, { foot: FOOT, back: north ? 19.3 : 18.4, round: true, cap: (i) => (top[i] === T ? 0.5 : top[i] === G ? 0.28 : 0.16), lip, over })
    if (hi) K.moulding(stone, line, false, [[0, FOOT - 0.12], [0.08, FOOT - 0.05], [0.08, FOOT + 0.05], [0, FOOT + 0.14]], true, (i) => !north || i > 0)
    const roof = K.walls(line).map((f) => f.at(f.l(-0.38), 0, -0.38)), e = K.walls(line).at(-1)!, end = e.at(e.r(-0.38), 0, -0.38), z = (y: number) => (north ? 19.5 : 18.65) + (y - 3) * 0.02
    const q = [...roof, end].map(([x, y]): V3 => [x, y, z(y)]), c: V3 = [cx, cy, z(cy)]; q.forEach((v, i) => K.tri(zinc, v, q[(i + 1) % q.length], c))
    const px = north ? 9.2 : -7.9, py = 4.6; beam(zinc, [[px, py, 18.6], [px, py, 25.6]], 0.14, 0.14, [1, 0, 0])
    if (!north) K.block(zinc, -9.75, -8.5, 2.9, 6.0, 18.5, 19.6)
  }

  // ================ the middle: town side
  const T = flat([-5.0, YT], [5.9, YT]), s = (x: number) => x + 5, seg = S(12, 5), C = { w: 6.28, zs: 5.05, rise: 3.18 }
  const town = (c: number, e = 0) => gateArch(c, C.w, C.zs, C.rise, seg, e), OFF = 7.4, SH = 8.3
  {
    const lower: Contour = [[s(5.75), 0], [s(5.75), OFF], [s(XN), SH], [s(XN), 9.5], [s(XS), 9.5], [s(XS), SH], [s(-4.93), OFF], [s(-4.93), 0]]
    const arch = town(s(AX)); K.plate(tuff, T, around(arch, lower))
    const holes: Contour[] = []
    for (const x of [-2.07, 2.95]) {
      const c = s(x)
      holes.push(K.biforium({ wall: tuff, glass: win, shaft: stone }, T, 0, { c, w: 1.62, z0: 9.85, zs: 12.2, lw: 0.6, lz: 11.8, seg: S(12, 4), lseg: S(8, 3), step: 0.24, depth: hi ? 0.35 : 0.2, r: hi ? 0.1 : 0 }))
      holes.push(K.window(W, T, 0, { c, w: 1.04, z0: 14.05, zs: 15.98, seg: S(10, 4), depth: 0.4 }))
      holes.push(K.sink(tuff, T, K.arch(c, 1.02, 17.2, 17.74, S(8, 3)), 0, hi ? 0.2 : 0.12, [], stone))
      if (hi) { K.bar(stone, T, [c - 0.92, 9.7], [c + 0.92, 9.7], 0.14, 0, 0.12); K.bar(dark, T, [c - 0.52, 15.3], [c + 0.52, 15.3], 0.07, -0.4, -0.32, 'e'); K.bar(dark, T, [c - 0.035, 14.05], [c + 0.035, 14.05], 2.43, -0.4, -0.32, 'e'); K.bar(stone, T, [c - 0.6, 17.06], [c + 0.6, 17.06], 0.13, 0, 0.09); K.bar(stone, T, [c - 0.6, 13.92], [c + 0.6, 13.92], 0.12, 0, 0.09) }
    }
    K.plate(tuff, T, [[s(XS), 9.5], [s(XN), 9.5], [s(XN), FOOT], [s(XS), FOOT]], holes)
    if (hi) voussoirs([tuff], T, arch, town(s(AX), 0.62), 0, 0.08)
    K.reveal(tuff, T, arch, 0, arch, -0.9, false)
    // the slopes where the lower part draws in, and the two flanks
    for (const [a, b, sg] of [[5.75, XN, 1], [-4.93, XS, -1]]) {
      const yb = sg > 0 ? YN(5.4) + 0.1 : YS(-4.6) + 0.1, Q = (x: number, y0: number, y1: number, X: number, z0: number, z1: number, part = tuff) => { const v: V3[] = [[x, y0, z0], [x, y1, z0], [X, y1, z1], [X, y0, z1]]; if (sg > 0) K.quad(part, v[0], v[1], v[2], v[3]); else K.quad(part, v[1], v[0], v[3], v[2]) }
      Q(a, YT, yb, a, 0, OFF); Q(a, YT, yb, b, OFF, SH, stone)
      const f = sg > 0 ? flat([b, YT], [b, yb + 0.3]) : flat([b, yb + 0.3], [b, YT]), w: Contour[] = []
      if (sg < 0) for (const [y, z] of [[-2.45, 15.0], [-4.4, 15.25]]) { const p = yb + 0.3 - y; const q = K.rect(p - 0.32, p + 0.32, z - 0.45, z + 0.45); K.reveal(tuff, f, q, 0, q, -0.35); K.fill(dark, f, q, -0.35); w.push(q) }
      K.plate(tuff, f, K.rect(0, f.w, SH, FOOT), w)
    }
    // rough basalt piers at the foot, stepped at their outer sides
    const jamb = [AX - C.w / 2 + 0.08, AX + C.w / 2 - 0.08], y = -7.0
    for (const sg of [-1, 1]) {
      const inner = jamb[sg > 0 ? 1 : 0], steps = sg > 0 ? [[7.15, 2.9], [6.9, 3.8], [6.45, 4.45], [5.95, 5.05]] : [[-5.85, 2.9], [-5.7, 3.8], [-5.45, 4.45], [-5.2, 5.05]]
      let z = 0; for (const [x, h] of steps) {
        const a = Math.min(inner, x), b = Math.max(inner, x); K.block(stone, a, b, y, -5.95, z, h)
        const front = flat([a, y], [b, y]), side = sg > 0 ? flat([x, y], [x, -5.95]) : flat([x, -5.95], [x, y]), o = { row: S(0.5, 0.58), len: S(0.7, 0.8), gap: 0.09, corners: 6 as const, tight: true, out: 0.12, sunk: 0.054 }, rough = hi ? boulders : cobbles
        rough(dark, front, z + 0.05, h - 0.05, rnd, { ...o, s0: 0.06, s1: front.w - 0.06, free: () => rnd() < 0.85 }); rough(dark, side, z + 0.05, h - 0.05, rnd, { ...o, s0: 0.06, s1: side.w - 0.06, free: () => rnd() < 0.8 })
        z = h
      }
    }
  }

  { // ================ the field side between the towers
    const x0 = 4.4, x1 = -3.6, F = flat([x0, YF], [x1, YF]), n = (x: number) => x0 - x, A = (e: number) => gateArch(n(AX), 5.46, 4.4, 3.45, seg, e), LED = 9.43, U = flat([5.2, YF], [-4.3, YF]), u = (x: number) => 5.2 - x
    K.plate(stone, F, around(A(0), [[F.w, 0], [F.w, LED], [0, LED], [0, 0]])); K.reveal(stone, F, A(0), 0, A(0), -1.1, false)
    voussoirs([stone], F, A(0), A(0.55), 0, 0.08)
    if (hi) {
      const p: [number, number][] = [[-0.02, 4.12], [0.13, 4.24], [0.13, 4.38], [-0.02, 4.42]], h = 2.73
      K.moulding(stone, [[AX + h + 0.9, YF], [AX + h, YF], [AX + h, YF - 1.1]], false, p); K.moulding(stone, [[AX - h, YF - 1.1], [AX - h, YF], [AX - h - 0.9, YF]], false, p)
      // rustic ashlar: rows of bossed blocks round the arch
      const B = A(0.62), lim = (z: number) => { let w = 2.73 + 0.62; for (let i = 2; i < B.length; i++) { const [a, b] = B[i]; if (b <= z + 0.02 && a > n(AX)) w = Math.min(w, a - n(AX)) } return z > B.reduce((m, q) => Math.max(m, q[1]), 0) ? 0 : w }
      for (let k = 0; k < 20; k++) { const z = 0.1 + k * 0.44; if (z > 8.6 || (z > 3.75 && z < 4.4)) continue; const w = z < 4 ? 2.75 : lim(z)
        for (const sg of [-1, 1]) for (let x = w + 0.06 + (k % 2) * 0.12; x < 3.95; ) { const l = 0.42 + rnd() * 0.4; if (rnd() < 0.75) slab(rnd() < 0.25 ? tuff : stone, F, K.rect(...(sg > 0 ? [n(AX) + x, n(AX) + x + l] : [n(AX) - x - l, n(AX) - x]) as [number, number], z, z + 0.39), 0, 0.09, 0.14); x += l + 0.05 } }
    }
    K.moulding(dark, [[4.6, YF], [-3.8, YF]], false, hi ? [[0, LED - 0.36], [0.14, LED - 0.2], [0.14, LED - 0.06], [0.2, LED - 0.03], [0.2, LED + 0.05], [0, LED + 0.14]] : [[0, LED - 0.3], [0.18, LED - 0.05], [0, LED + 0.14]])
    const holes: Contour[] = []
    for (const x of [2.62, -1.58]) holes.push(K.biforium({ wall: tuff, glass: win, shaft: stone }, U, 0, { c: u(x), w: 1.36, z0: 10.25, zs: 11.95, lw: 0.58, lz: 11.92, seg: S(8, 4), lseg: S(8, 3), step: hi ? 0.08 : 0.07, depth: hi ? 0.35 : 0.2, r: hi ? 0.09 : 0 }))
    for (const x of [2.6, -1.52]) { const q = K.rect(u(x) - 0.38, u(x) + 0.38, 14.5, 16.2); K.reveal(tuff, U, q, 0, q, -0.35); K.fill(win, U, q, -0.35); holes.push(q); if (hi) { K.bar(stone, U, [u(x) - 0.55, 16.21], [u(x) + 0.55, 16.21], 0.17, 0, 0.1); holes.push(K.sink(tuff, U, K.arch(u(x), 0.76, 16.42, 16.62, 8), 0, 0.14, [], stone)) } }
    K.plate(tuff, U, K.rect(0, U.w, LED, FOOT), holes)
    if (hi) K.bar(stone, U, [0, 14.12], [U.w, 14.12], 0.14, 0, 0.07, 'e')
    // three pointed blind arches on shared pilasters
    const P = [4.0, 1.58, -0.48, -2.9]
    if (hi) for (const x of P) slab(stone, U, K.rect(u(x) - 0.17, u(x) + 0.17, LED + 0.1, 12.2), 0, 0.09)
    for (let i = 0; i < 3; i++) { const c = u((P[i] + P[i + 1]) / 2), w = P[i] - P[i + 1] - 0.34, a = K.pointed(c, w, 9.5, 12.2, w * 0.56, S(6, 3)), b = K.pointed(c, w + 0.33, 9.5, 12.2, w * 0.56 + 0.22, S(6, 3)); voussoirs(hi ? [stone, dark] : [stone], U, a, b, 0, 0.09, (k) => (hi && (k * 3 + i * 2) % 7 === 0 ? 1 : 0)) }
    // the imperial eagle on its shield, between the windows
    const c = u(0.55), kite = (h: number, z: number, t: number): Contour => [[c, z], [c + h * 0.62, z + t * 0.2], [c + h, z + t * 0.52], [c + h, z + t], [c - h, z + t], [c - h, z + t * 0.52], [c - h * 0.62, z + t * 0.2]]
    slab(stone, U, kite(0.72, 10.5, 1.85), 0, 0.11)
    if (hi) {
      const B = (q: XY[], d = 0.2) => slab(tuff, U, q.map(([x, z]): XY => [c + x, 11.3 + z]), 0.11, d)
      B([[-0.12, -0.3], [0.12, -0.3], [0.17, 0.1], [0.1, 0.42], [-0.1, 0.42], [-0.17, 0.1]], 0.24); B([[-0.09, 0.42], [0.09, 0.42], [0.13, 0.62], [0, 0.72], [-0.09, 0.66]], 0.22)
      for (const m of [-1, 1]) for (const w of [[[0.16, 0.12], [0.62, 0.45], [0.6, 0.66], [0.16, 0.36]], [[0.16, 0.0], [0.64, 0.16], [0.64, 0.38], [0.16, 0.12]], [[0.16, -0.12], [0.55, -0.12], [0.62, 0.08], [0.16, 0]]] as XY[][]) { const q = w.map(([x, z]): XY => [x * m, z]); B(m > 0 ? q : q.reverse(), 0.18) }
      B([[0, -0.7], [0.22, -0.5], [0.12, -0.3], [-0.12, -0.3], [-0.22, -0.5]], 0.19)
    }
  }

  { // ================ passage
    const V = { x0: AX - 3.45, x1: AX + 3.45, y0: -5.87, y1: 1.02, zs: 5, top: 8.85 }, n = S(8, 3)
    groinVault({ wall: stone, vault: tuff }, V.x0, V.x1, V.y0, V.y1, V.zs, V.top, n)
    vaultEnd(stone, flat([V.x0 - 1, V.y1], [V.x1 + 1, V.y1]), 4.45, 3.45, V.zs, V.top, n, gateArch(4.45, 5.46, 4.4, 3.45, seg))
    vaultEnd(tuff, flat([V.x1 + 1, V.y0], [V.x0 - 1, V.y0]), 4.45, 3.45, V.zs, V.top, n, gateArch(4.45, C.w, C.zs, C.rise, seg))
    for (const f of [flat([V.x1, V.y1], [V.x1, V.y0]), flat([V.x0, V.y0], [V.x0, V.y1])]) (hi ? boulders : cobbles)(dark, f, 0.1, 4.7, rnd, { row: S(0.6, 0.66), len: S(0.72, 0.85), gap: 0.1, tight: true })
    // the foot of the town arch between the basalt piers
    K.quad(tuff, [AX + C.w / 2, YT, 0], [AX + C.w / 2, V.y0 + 0.02, 0], [AX + C.w / 2, V.y0 + 0.02, C.zs], [AX + C.w / 2, YT, C.zs]); K.quad(tuff, [AX - C.w / 2, V.y0 + 0.02, 0], [AX - C.w / 2, YT, 0], [AX - C.w / 2, YT, C.zs], [AX - C.w / 2, V.y0 + 0.02, C.zs])
  }

  { // ================ battlements and roof of the middle
    const T = 20.2, G = 19.45, my = [1.4, -0.35, -1.25, -2.85, -3.75, -5.35, -6.05], mx = [-3.05, -2.2, -0.88, -0.2, 1.12, 1.85, 3.17, 3.95], fx = [4.3, 3.56, 2.05, 1.28, -0.23, -0.97, -2.43, -3.3]
    const pts: XY[] = [[XS, YF], ...my.map((y): XY => [XS, y]), [XS, YT], ...mx.map((x): XY => [x, YT]), [XN, YT], ...[...my].reverse().map((y): XY => [XN, y]), [XN, YF], ...fx.map((x): XY => [x, YF]), [XS + 0.001, YF]]
    // merlon and gap by turns; corners run through as one merlon
    const top: number[] = [T], add = (n: number, start: boolean) => { for (let i = 0; i < n; i++) top.push(start === (i % 2 === 0) ? T : G) }
    add(my.length - 1, false); top.push(T, T); add(mx.length - 1, false); top.push(T, T); add(my.length - 1, false); top.push(T, T); add(fx.length - 1, false); top.push(T)
    crest({ wall: tuff, cap: dark }, pts, top, { foot: FOOT, back: 18.3, cap: (i) => (top[i] === G ? 0.28 : 0.5), lip, over })
    if (hi) K.moulding(stone, [[XS, 1.5], [XS, YT], [XN, YT], [XN, -0.2]], false, [[0, FOOT - 0.12], [0.08, FOOT - 0.05], [0.08, FOOT + 0.05], [0, FOOT + 0.14]])
    if (hi) K.moulding(stone, [[4.9, YF], [-3.9, YF]], false, [[0, FOOT - 0.12], [0.08, FOOT - 0.05], [0.08, FOOT + 0.05], [0, FOOT + 0.14]])
    const z = (y: number) => 18.6 + (y + 2) * 0.03, a = XS + 0.4, b = XN - 0.4, y0 = YT + 0.4, y1 = YF - 0.4; K.quad(zinc, [a, y0, z(y0)], [b, y0, z(y0)], [b, y1, z(y1)], [a, y1, z(y1)])
    K.block(zinc, -3.0, -1.7, -5.3, -4.2, 18.4, 19.5)
    if (hi) for (const x of [-2.6, 0.6, 3.6]) beam(zinc, [[x, YT + 0.75, 18.3], [x, YT + 0.75, 22.6]], 0.06, 0.06, [1, 0, 0])
    // the slanting corner by the southern tower, and the stair turret below it
    const f = flat([-6.0, YS(-6.0) + 0.1], [XS + 0.1, -0.55])
    K.plain(tuff, f, 18.2, T)
    crest({ wall: tuff, cap: dark }, [[-6.0, YS(-6.0) + 0.1], [XS + 0.1, -0.55]], [T], { foot: T, back: 18.4, cap: () => 0.5, lip, over })
    K.tri(zinc, [-6.15, 1.6, 18.8], [XS + 0.2, -0.75, 18.8], [XS + 0.2, 2.0, 18.8]); K.tri(tuff, [-6.0, 1.3, 18.2], [XS + 0.1, 1.7, 18.2], [XS + 0.1, -0.55, 18.2])
    if (hi) slab(dark, f, K.rect(f.w / 2 - 0.1, f.w / 2 + 0.1, 19.1, 19.95), 0, 0.06)
    const cx = -5.75, cy = -0.3, r = 1.55, n = S(12, 5), arc = K.arc(cx, cy, r, 130, 325, n), A = bent(arc), wins = hi ? [3, 5, 7, 9] : [1, 3]
    A.forEach((g, i) => { const h: Contour[] = []; if (wins.includes(i)) h.push(K.window(W, g, 0, { c: g.w / 2, w: Math.min(0.42, g.w - 0.1), z0: 15.2, zs: 16.7, seg: S(6, 2), depth: 0.2 })); K.plate(tuff, g, K.whole(g, 13.9, 17.9), h) })
    K.moulding(stone, arc, false, hi ? [[0, 17.8], [0.14, 17.95], [0.14, 18.1], [0, 18.12]] : [[0, 17.8], [0.14, 18.05], [0, 18.12]], true); if (hi) K.moulding(stone, arc, false, [[0, 14.2], [0.1, 14.3], [0.1, 14.42], [0, 14.52]], true)
    K.coneRoof(zinc, K.arc(cx, cy, r + 0.12, 130, 325, n).map(([x, y]): V3 => [x, y, 18.08]), [cx, cy, 18.75], { round: true, floor: false }); K.tri(zinc, [...K.arc(cx, cy, r + 0.12, 325, 330, 1)[0], 18.08] as V3, [...K.arc(cx, cy, r + 0.12, 130, 131, 1)[0], 18.08] as V3, [cx, cy, 18.75])
    // its square foot with a little blind arcade
    const X = -7.45, Y = -2.0, B: XY[] = [[X, 1.2], [X, Y], [XS + 0.05, Y]]
    K.walls(B).forEach((g) => { const m = Math.max(3, Math.round(g.w / 0.62)), h = hi ? Array.from({ length: m }, (_, i) => K.sink(tuff, g, K.arch(((i + 0.5) * g.w) / m, 0.38, 12.75, 13.35, 5), 0, 0.14, [], stone)) : []; K.plate(tuff, g, K.whole(g, 10.3, 13.95), h) })
    K.moulding(stone, B, false, hi ? [[0, 13.78], [0.12, 13.86], [0.12, 14.0], [0, 14.02]] : [[0, 13.8], [0.12, 14.0], [0, 14.02]]); K.quad(tuff, [X, Y, 14.0], [XS + 0.05, Y, 14.0], [XS + 0.05, 1.6, 14.0], [X, 1.2, 14.0])
    if (hi) { K.block(zinc, XS - 0.16, XS - 0.03, -1.42, -1.29, 13.9, 18.3); K.block(zinc, XS - 0.3, XS, -1.52, -1.19, 18.1, 18.5) }
  }

  { // ================ the modern annexe south of the middle: stone below, a storey in timber and glass on columns
    const xw = -12.65, xg = -11.05, xm = -6.65, xe = XS + 0.02, ys = -6.1, FL = 4.5, TOP = 10.45, S0 = flat([xg, ys], [xe, ys]), t = (x: number) => x - xg, U = flat([xw, ys], [xm, ys]), v = (x: number) => x - xw
    // ground floor and the stone bay beside the gate
    const holes: Contour[] = [], put = (x0: number, x1: number, z0: number, z1: number, bars: boolean) => { const q = K.rect(t(x0), t(x1), z0, z1); K.reveal(tuff, S0, q, 0, q, -0.25, z0 > 0.1); K.fill(win, S0, q, -0.25); holes.push(q); if (hi) { const fr = (a: number, b: number, c: number, d: number, o = -0.12) => K.bar(stone, S0, [a, c], [b, c], d - c, -0.25, o); fr(t(x0), t(x1), z1 - 0.08, z1); fr(t(x0), t(x0) + 0.08, z0, z1 - 0.08); fr(t(x1) - 0.08, t(x1), z0, z1 - 0.08); if (bars) for (let x = t(x0) + 0.2; x < t(x1) - 0.22; x += 0.17) K.bar(dark, S0, [x, z0], [x + 0.045, z0], z1 - z0, -0.25, -0.04, 't') } }
    put(-10.75, -9.6, 2.9, 4.15, false); put(-8.2, -7.0, 2.9, 4.15, false); put(-10.75, -9.6, 0.65, 2.0, true); put(-8.15, -7.05, 0, 2.05, true)
    K.plate(tuff, S0, around2(holes, [[0, 0], [t(xe), 0], [t(xe), TOP], [t(xm), TOP], [t(xm), FL], [0, FL]]), holes.filter((_, i) => i !== 3))
    if (hi) { slab(dark, S0, K.rect(t(-9.25), t(-8.45), 1.5, 1.85), 0, 0.07); slab(dark, S0, K.ngon(t(-8.85), 2.6, 0.3, 8), 0, 0.12) }
    K.plain(tuff, flat([xg, 1.6], [xg, ys]), 0, FL)
    // the timber storey, its closed end where the bridge joined until 2017
    const E = flat([xw, 1.5], [xw, ys]), g = [5.6, 9.2]
    K.plate(wood, U, K.rect(0, v(xm), FL, TOP), [K.rect(v(-12.2), v(xm) - 0.05, g[0], g[1])]); K.plain(wood, E, FL, TOP)
    const q = K.rect(v(-12.2), v(xm) - 0.05, g[0], g[1]); K.reveal(dark, U, q, 0, q, -0.16); K.fill(win, U, q, -0.16)
    for (const x of [-12.12, -8.8, xm - 0.13]) K.bar(dark, U, [v(x) - 0.07, g[0]], [v(x) + 0.07, g[0]], g[1] - g[0], -0.16, 0.05); K.bar(dark, U, [v(-12.2), 7.3], [v(xm) - 0.05, 7.3], 0.14, -0.16, 0.06)
    if (hi) { for (const [z0, z1] of [[FL, g[0]], [g[1], TOP]]) for (let z = z0 + 0.12; z < z1 - 0.1; z += 0.24) { K.bar(wood, U, [0, z], [v(xm), z], 0.16, 0, 0.06); K.bar(wood, E, [0, z], [E.w, z], 0.16, 0, 0.06) }; for (let z = g[0] + 0.1; z < g[1]; z += 0.24) K.bar(wood, E, [0, z], [E.w, z], 0.16, 0, 0.06) }
    K.plain(wood, flat([xm, ys], [xm, ys + 0.3]), FL, TOP)
    K.quad(wood, [xw, 1.5, FL], [xg, 1.5, FL], [xg, ys, FL], [xw, ys, FL]); K.quad(wood, [xw, 1.5, FL], [xw, 1.5, TOP], [xg, 1.5, TOP], [xg, 1.5, FL])
    for (const y of [-5.6, -2.6]) dark.loft([0, FL].map((z) => K.ngon(xw + 0.5, y, 0.26, S(10, 6)).map(([a, b]): V3 => [a, b, z])))
    // roof with its raised light
    K.roofSlab(zinc, [[xw - 0.12, ys - 0.12, TOP + 0.2], [XS - 0.02, ys - 0.12, TOP + 0.2], [XS - 0.02, 1.9, TOP + 0.2], [xw - 0.12, 1.5, TOP + 0.2]], 0.22)
    K.block(zinc, -7.6, XS - 0.05, -4.5, -2.0, TOP + 0.1, 11.75); if (hi) K.block(zinc, -10.6, -9.6, -4.1, -3.2, TOP + 0.1, 11.1)
    // broken end of the old wall at the foot of the southern tower
    K.block(stone, -13.55, -12.3, 0.9, 2.3, 0, 2.5, 1.7, 'w')
    if (hi) boulders(dark, flat([-13.55, 0.9], [-12.3, 0.9]), 0.05, 0.8, rnd, { row: 0.36, len: 0.45 })
  }
  /** A door is a notch in the foot of the wall, not a hole. */
  function around2(h: Contour[], c: Contour): Contour { const d = h[3], a = Math.min(...d.map((q) => q[0])), b = Math.max(...d.map((q) => q[0])), z = Math.max(...d.map((q) => q[1])); return [c[0], [a, 0], [a, z], [b, z], [b, 0], ...c.slice(1)] }

  // floodlit warm on the field side (night photo), fading round the towers; no photo shows the town side at night, so it stays dark
  const ramp = (x: number) => Math.min(1, Math.max(0, x))
  const lit = (k: number) => (p: V3, n: V3) => (n[2] > 0.6 ? 0.08 : k * (0.95 - 0.25 * Math.min(1, p[2] / 21)) * ramp((n[1] + 0.2) / 0.45) * ramp((p[1] + 3) / 4))
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: tuff, material: { ...finish('hahnentor-tuff', 0xc7bca6), floodlight: lit(1) } },
    { part: stone, material: { ...finish('hahnentor-trachyte', 0xb5ad9c), floodlight: lit(0.85) } },
    { part: dark, material: { ...finish('hahnentor-basalt', 0x4b4947), floodlight: lit(0.5) } },
    { part: win, material: { ...PALETTE.window, color: 0x66757f } },
    { part: wood, material: finish('hahnentor-timber', 0x655049) },
    { part: zinc, material: finish('hahnentor-zinc', 0xa9afb0) },
  ]
  lift(parts, LIFT)
  if (process.env.N) console.log(parts.map((p) => [p.material.name, p.part.triangles].join(' ')).join(', '))
  return parts
}

if (import.meta.main) for (const hi of process.env.LOW ? [false] : [false, true]) {
  const parts = build(hi), title = 'Hahnentorburg, Köln'
  const tris = parts.reduce((n, { part }) => n + part.triangles, 0), bytes = writeGlb(title, parts).length
  if (!process.env.OPEN) closeUp(parts, roomFor(tris, hi ? 36000 : 6500, bytes, hi ? 1.42e6 : 248.5e3))
  const out = writeGlb(title, parts), n = parts.reduce((n, { part }) => n + part.triangles, 0)
  await Bun.write(`${import.meta.dir}/../models/${ID}${hi ? '.detail' : ''}.glb`, out)
  console.log(`${hi ? 'detail' : 'low'}: ${tris} triangles, ${n} closed, ${(out.length / 1000).toFixed(0)} KB`)
}
