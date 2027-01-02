/**
 * Portalkran of the former Howaldtswerke-Deutsche Werft, now German Naval Yards, Kiel-Gaarden (1975): the 900 t gantry crane over the big
 * dry dock (Dock 8a), procedural geometry, CC0-1.0. The smaller 450 t crane 200 m to the south is not part of it.
 *
 * Frame: x along the girder to the east-north-east, y along the crane rails to the north-north-west (bearing -16), z up, metres. Origin
 *   midway between the two rails under the girder. The heights in this file count from the quay (+3.2 to +3.4 m NHN on both sides,
 *   tools/terrain.ts grid). The model is then raised by QUAY: the map puts y = 0 on the lowest ground under a model, and that is the
 *   floor of the dry dock, 13.5 m down. Two plain walls carry the feet from there. The
 *   map's ground hides the east one; the west one shows on its dock side, where the real dock has its wall. Without terrain both show.
 *
 * Which crane: Magnussen's photos of June to September 1975 show this one being put up for the then new dock; the Commons categories
 *   "Dock 7" and "Dock 8" show two cranes of 1965.
 * Published: 900 t (OSM crane:maxload, de.wikipedia "German Naval Yards Kiel", and painted on the leg); height 105 m (OSM).
 *   No published span was found (OSM has est_width=130, which the orthophoto does not bear out).
 * Measured on the state orthophoto: rails at x = -82 and 82 (span 164 m), the feet (58 to 61 m long), the girder's direction and width (two
 *   box girders, 12 m over both), where the crane and its trolleys stood. The orthophoto shifts what is high up by 11 to 16 m;
 *   that is taken out with the girder's known end.
 * Measured on photos, with the 164 m between the rails as the scale: four cameras solved together (Hochhaus 2018, AleWi 2026, Isderion
 *   2009, Suessen 2017) give a girder 186 m long with its underside 82.5 m up; Isderion's almost square-on photo alone gives 181 m and
 *   81.8 m. Built is the four-camera result made 2.5 % smaller, to the 181 m: underside 80.4 m, girder 12.1 m deep, roof of the large
 *   trolley 104.8 m. That is close to OSM's 105 m but no independent proof of it; heights may be 2 to 3 % low.
 * Estimated: the bogies' and beams' shapes near the ground, all that is under the trolleys, the small crane on the roof, railing pitch.
 *
 * Lettering: GERMAN NAVAL YARDS on the dark blue panel of the north side, as in 2018 and still in August 2026; 900 t on the rigid leg. The
 *   south side has none (2018, a patch painted over). The letters stand 10 cm proud here; the real ones are painted.
 * Left out: slings under the hooks, stairs and ladders, cables and festoons, the painted-over patch of the south side, the crane rails.
 *
 * Night: no photo of the crane lit at night was found, so nothing on it is lit.
 *
 * Photos (Wikimedia Commons), for proportions and colours only: the list is in the placement's references.
 * State data: GeoBasis-DE/LVermGeo SH, CC BY 4.0 (DOP20). Ground: Mapterhorn. Crane and its position: OpenStreetMap contributors, ODbL.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { cross, len, Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

type P2 = [number, number]
const ID = 'kiel-portalkran'
const plus = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mid = (q: V3[]): V3 => q.reduce((s, e) => plus(s, e, 1 / q.length), [0, 0, 0] as V3)
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
function poly(p: Part, q: V3[], out: V3) {
  let c: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) c = plus(c, cross(sub(q[i], q[0]), sub(q[i + 1], q[0])))
  const w = dot(c, out) < 0 ? [...q].reverse() : q
  for (let i = 1; i + 1 < w.length; i++) if (len(cross(sub(w[i], w[0]), sub(w[i + 1], w[0]))) > 1e-6) p.tri(w[0], w[i], w[i + 1])
}
/** Rings of the same size joined to a closed, faceted body. */
function body(p: Part, rings: V3[][], caps: [boolean, boolean] = [true, true]) {
  const n = rings[0].length
  for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, q = [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]]
    poly(p, q, sub(mid(q), mid([...rings[k], ...rings[k + 1]])))
  }
  const a = rings[0], b = rings[rings.length - 1]
  if (caps[0]) poly(p, a, sub(mid(a), mid(rings[1]))); if (caps[1]) poly(p, b, sub(mid(b), mid(rings[rings.length - 2])))
}
const rect = (x0: number, x1: number, y0: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, caps: [boolean, boolean] = [true, true]) => body(p, [rect(x0, x1, y0, y1, z0), rect(x0, x1, y0, y1, z1)], caps)
/** A convex outline [y, z] given a thickness along x. */
const slab = (p: Part, x0: number, x1: number, q: P2[]) => body(p, [q.map(([y, z]) => [x0, y, z] as V3), q.map(([y, z]) => [x1, y, z] as V3)])
const ring = (c: V3, rx: number, ry: number, n: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * (i + 0.5)) / n; return [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a), c[2]] })

// ---- the crane, metres
const RW = -82, RE = 82.2 // the two feet
const QUAY = 13.8 // the quay over y = 0 (the dock floor, and 0.3 m that the map sinks a flat model)
const X0 = -89, X1 = 92.5, X1B = 91.5 // the girder's ends; the east one leans in towards the leg
const TOP = 92.5, BOT = 80.4, HT = 5.95, HB = 4.55, GAP = 2 // half widths at top and bottom, half the gap between the two girders
const TIE0 = X0 + 3.6, TIE1 = 80 // the gap runs between the closed ends
const PANEL: P2 = [-29.5, 33.5]
const side = (z: number) => HB + ((HT - HB) * (z - BOT)) / (TOP - BOT)

/** Bold grotesque capitals as convex pieces in a box of w x 1 with strokes sx wide and sy high. */
function glyph(ch: string, w: number, sx: number, sy: number, n: number): P2[][] {
  const bar = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const slant = (x0: number, y0: number, x1: number, y1: number, h: number): P2[] => [[x0, y0], [x0 + h, y0], [x1 + h, y1], [x1, y1]]
  const H = Math.PI / 2, k = sx * 1.12
  const bend = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, m: number): P2[][] => {
    const at = (r: number, a: number): P2 => [cx + (rx - r * sx) * Math.cos(a), cy + (ry - r * sy) * Math.sin(a)]
    return Array.from({ length: m }, (_, i) => { const a = a0 + ((a1 - a0) * i) / m, b = a0 + ((a1 - a0) * (i + 1)) / m; return [at(0, a), at(0, b), at(1, b), at(1, a)] })
  }
  switch (ch) {
    case 'G': return [...bend(w / 2, 0.5, w / 2, 0.5, H * 0.32, H * 3.72, 4 * n), bar(w - sx, w, 0.02, 0.52), bar(w * 0.54, w - sx, 0.52 - sy, 0.52)]
    case 'E': return [bar(0, sx, 0, 1), bar(sx, w, 0, sy), bar(sx, w * 0.94, 0.42, 0.42 + sy), bar(sx, w, 1 - sy, 1)]
    case 'R': { const r = w * 0.42, c = w * 0.94 - r; return [bar(0, sx, 0, 1), bar(sx, c, 1 - sy, 1), bar(sx, c, 0.41, 0.41 + sy), ...bend(c, 0.705, r, 0.295, -H, H, 2 * n), bar(w - sx, w, 0, 0.36), bar(c - sx * 0.2, w, 0.36, 0.41 + sy * 0.4)] }
    case 'M': return [bar(0, sx, 0, 1), bar(w - sx, w, 0, 1), slant(w / 2 - k / 2, 0, 0, 1, k), slant(w / 2 - k / 2, 0, w - k, 1, k)]
    case 'N': return [bar(0, sx, 0, 1), bar(w - sx, w, 0, 1), slant(w - k, 0, 0, 1, k)]
    case 'A': return [slant(0, 0, w / 2 - k / 2, 1, k), slant(w - k, 0, w / 2 - k / 2, 1, k), bar(w * 0.24, w * 0.76, 0.2, 0.2 + sy)]
    case 'V': return [slant(w / 2 - k / 2, 0, 0, 1, k), slant(w / 2 - k / 2, 0, w - k, 1, k)]
    case 'Y': return [bar(w / 2 - sx / 2, w / 2 + sx / 2, 0, 0.45), slant(w / 2 - sx / 2, 0.4, 0, 1, k), slant(w / 2 + sx / 2 - k, 0.4, w - k, 1, k)]
    case 'L': return [bar(0, sx, 0, 1), bar(sx, w, 0, sy)]
    case 'D': { const r = w * 0.55, c = w - r; return [bar(0, sx, 0, 1), bar(sx, c, 0, sy), bar(sx, c, 1 - sy, 1), ...bend(c, 0.5, r, 0.5, -H, H, 3 * n)] }
    case 'S': return [...bend(w / 2, 0.72, w / 2, 0.28, 0.25, 3 * H, 3 * n), ...bend(w / 2, 0.28 + sy / 2, w / 2, 0.28 + sy / 2, H, -2 * H + 0.05, 3 * n)]
    case '9': return [...bend(w / 2, 0.68, w / 2, 0.32, 0, 4 * H, 5 * n), bar(w - sx, w, 0.3, 0.68), ...bend(w / 2, 0.3, w / 2, 0.3, -2 * H + 0.2, 0, 3 * n)]
    case '0': return [bar(0, sx, 0.3, 0.7), bar(w - sx, w, 0.3, 0.7), ...bend(w / 2, 0.7, w / 2, 0.3, 0, 2 * H, 3 * n), ...bend(w / 2, 0.3, w / 2, 0.3, -2 * H, 0, 3 * n)]
    case 't': return [bar(w * 0.3, w * 0.3 + sx, 0, 1), bar(0, w, 0.6, 0.6 + sy), bar(w * 0.3 + sx, w, 0, sy)]
  }
  throw new Error(`no glyph ${ch}`)
}
// GERMAN NAVAL YARDS: left and right edge of each letter, read off the 2018 aerial (pixels of an enlarged crop); G, N and Y are taller
const SIGN: [string, number, number, boolean?][] = [
  ['G', 145, 275, true], ['E', 288, 365], ['R', 380, 465], ['M', 475, 575], ['A', 578, 676], ['N', 684, 765], ['N', 805, 915, true], ['A', 922, 1022], ['V', 1008, 1100], ['A', 1086, 1168],
  ['L', 1160, 1226], ['Y', 1226, 1340, true], ['A', 1312, 1408], ['R', 1410, 1492], ['D', 1503, 1583], ['S', 1590, 1665]]

function crane(fine: boolean) {
  const blue = new Part(), panel = new Part(), orange = new Part(), ochre = new Part(), dark = new Part(), white = new Part()
  const sides = fine ? 16 : 10

  // ---- the girder: two boxes with sloping outer webs, joined at both ends
  const end = (z: number) => X1B + ((X1 - X1B) * (z - BOT)) / (TOP - BOT)
  const web = (p: Part, s: number, x0: number, x1: number, z0: number, z1: number) => { const at = (x: number, z: number): V3 => [x === X1 ? end(z) : x, s * side(z), z]; poly(p, [at(x0, z0), at(x1, z0), at(x1, z1), at(x0, z1)], [0, s, -0.1]) }
  web(blue, -1, X0, X1, BOT, TOP)
  // the north side carries the dark panel of the lettering and a smaller patch where the old name was painted over
  web(blue, 1, X0, PANEL[0], BOT, TOP); web(panel, 1, PANEL[0], PANEL[1], BOT, TOP); web(blue, 1, PANEL[1], 71.5, BOT, TOP); web(blue, 1, 83, X1, BOT, TOP)
  web(blue, 1, 71.5, 83, BOT, 86.1); web(panel, 1, 71.5, 83, 86.1, 89.2); web(blue, 1, 71.5, 83, 89.2, TOP)
  for (const [z, h, up] of [[TOP, HT, 1], [BOT, HB, -1]]) {
    const e = end(z)
    for (const s of [-1, 1]) poly(blue, [[TIE0, s * GAP, z], [TIE1, s * GAP, z], [TIE1, s * h, z], [TIE0, s * h, z]], [0, 0, up])
    poly(blue, [[X0, -h, z], [TIE0, -h, z], [TIE0, h, z], [X0, h, z]], [0, 0, up]); poly(blue, [[TIE1, -h, z], [e, -h, z], [e, h, z], [TIE1, h, z]], [0, 0, up])
  }
  for (const s of [-1, 1]) poly(blue, [[TIE0, s * GAP, BOT], [TIE1, s * GAP, BOT], [TIE1, s * GAP, TOP], [TIE0, s * GAP, TOP]], [0, -s, 0])
  poly(blue, [[TIE0, -GAP, BOT], [TIE0, GAP, BOT], [TIE0, GAP, TOP], [TIE0, -GAP, TOP]], [1, 0, 0]); poly(blue, [[TIE1, -GAP, BOT], [TIE1, GAP, BOT], [TIE1, GAP, TOP], [TIE1, -GAP, TOP]], [-1, 0, 0])
  poly(blue, [[X0, -HB, BOT], [X0, HB, BOT], [X0, HT, TOP], [X0, -HT, TOP]], [-1, 0, 0]); poly(blue, [[X1B, -HB, BOT], [X1B, HB, BOT], [X1, HT, TOP], [X1, -HT, TOP]], [1, 0, 0])

  // ---- the name, on the plane of the leaning web
  const slope = (HT - HB) / (TOP - BOT), nl = Math.hypot(1, slope)
  const letters = (p: Part, bits: P2[][], u0: number, z0: number, cap: number, y: (z: number) => number, lean: number, d: number) => {
    const at = (u: number, v: number, w: number): V3 => { const z = z0 + v * cap; return [u0 - u, y(z) + w, z - w * lean] }
    for (const raw of bits) body(p, [raw.map(([u, v]) => at(u, v, -0.02)), raw.map(([u, v]) => at(u, v, d))], [false, true])
  }
  for (const [ch, a, b, tall] of SIGN) {
    const px = 63 / 1630, w = (b - a) * px, cap = tall ? 6 : 4.35, s = tall ? 1.12 : 0.82
    letters(white, glyph(ch, w, s, s / cap, fine ? 3 : 2), 33.5 - (a - 90) * px, 83.2, cap, side, slope, 0.12 / nl)
  }
  if (fine) {
    // the ledges above and below the name
    for (const [x0, x1, z] of [[-41, 32, 90.7], [23, 32, 81.8], [-16, 13.5, 81.8], [-41, -25, 81.8]]) body(blue, [[x0, -1], [x1, -1], [x1, 1], [x0, 1]].map(([x, k]) => [0, 0.16].map((d) => [x, side(z + k * 0.09) + d - 0.02 * (d ? 0 : 1), z + k * 0.09] as V3)).reduce((r, q) => { r[0].push(q[0]); r[1].push(q[1]); return r }, [[], []] as V3[][]), [false, true])
    // plate joints of the webs, the east face and the west end: narrow upright ribs
    for (const x of [-82.5, -58, 46, 68]) for (const s of [-1, 1]) body(blue, [[x - 0.12, 0], [x + 0.12, 0], [x + 0.12, 1], [x - 0.12, 1]].map(([a, k]) => [a, k ? TOP - 0.1 : BOT + 0.1] as P2).reduce((r, [a, z]) => { r[0].push([a, s * (side(z) - 0.02), z]); r[1].push([a, s * (side(z) + 0.1), z]); return r }, [[], []] as V3[][]), [false, true])
    box(blue, X0 - 0.1, X0 + 0.02, -0.12, 0.12, BOT + 0.1, TOP - 0.1)
    // trolley rails, and the railing round the deck
    for (const s of [-1, 1]) for (const y of [4.6, 2.6]) box(dark, X0 + 1.5, 80, s * y - 0.1, s * y + 0.1, TOP - 0.02, TOP + 0.25, [false, true])
    const rail = (a: V3, b: V3, step: number) => {
      const l = len(sub(b, a)), d = sub(b, a).map((e) => e / l) as V3, n: V3 = [-d[1], d[0], 0], k = Math.round(l / step)
      const beam = (z0: number, z1: number) => body(dark, [a, b].map((e) => [[-0.04, z0], [0.04, z0], [0.04, z1], [-0.04, z1]].map(([w, z]) => plus([e[0], e[1], e[2] + z], n, w))))
      beam(1.02, 1.1); beam(0.52, 0.58)
      for (let i = 0; i <= k; i++) { const c = plus(a, d, 0.05 + ((l - 0.1) * i) / k); body(dark, [-0.02, 1.02].map((z) => [[-0.04, -0.04], [0.04, -0.04], [0.04, 0.04], [-0.04, 0.04]].map(([u, w]) => plus(plus([c[0], c[1], c[2] + z], d, u), n, w))), [false, false]) }
    }
    const y = HT - 0.15; for (const s of [-1, 1]) rail([X0 + 0.15, s * y, TOP], [X1 - 0.2, s * y, TOP], 3)
    rail([X0 + 0.15, -y, TOP], [X0 + 0.15, y, TOP], 3); rail([X1 - 0.2, -y, TOP], [X1 - 0.2, y, TOP], 3)
    // the hinged leg's platforms
    for (const [z, rx, ry] of [[78.9, 3, 4.1], [75.4, 3.1, 4.2]]) { const q = ring([RW, 0, z], rx - 0.1, ry - 0.1, 12); q.forEach((a, i) => rail(a, q[(i + 1) % 12], 2.5)) }
    letters(dark, glyph('9', 1.05, 0.28, 0.13, 2), 87.3, 60.2, 2.2, (z) => legY(z), legLean, 0.1); letters(dark, glyph('0', 1.05, 0.28, 0.13, 2), 86, 60.2, 2.2, (z) => legY(z), legLean, 0.1); letters(dark, glyph('0', 1.05, 0.28, 0.13, 2), 84.7, 60.2, 2.2, (z) => legY(z), legLean, 0.1)
    letters(dark, glyph('t', 0.8, 0.28, 0.15, 2), 82.6, 60.2, 1.9, (z) => legY(z), legLean, 0.1)
  }

  // ---- the rigid leg: a box that widens to the full girder end, its inner face upright
  const leg = (x0: number, x1: number, y: number, z: number) => rect(x0, x1, -y, y, z)
  body(blue, [leg(80, 84.6, 3.7, 11), leg(80, 89.88, LEGY, 64), leg(80, X1B, HB, BOT)], [false, false])
  // the platform with the electrical cabins that hangs in the corner under the girder
  box(dark, 74.6, 80.02, -2.6, 2.6, 77.6, 80.42)

  // ---- the hinged leg: two tubes that meet in a head under the girder
  const tube = (z: number) => 16.9 - 0.228 * (z - 8), R = 1.65
  for (const s of [-1, 1]) body(orange, [7.9, 73].map((z) => ring([RW, s * tube(z), z], R, R * 1.03, sides)), [false, false])
  body(orange, [ring([RW, 0, 70.9], 1.85, 3.3, sides), ring([RW, 0, 71.6], 2.05, 4.05, sides), ring([RW, 0, 73.7], 2.05, 3.85, sides), ring([RW, 0, 76.6], 2.05, 3, sides), ring([RW, 0, 80.42], 2.5, 3.5, sides)], [true, false])
  for (const [z, rx, ry] of [[78.9, 3, 4.1], [75.4, 3.1, 4.2]]) body(orange, [ring([RW, 0, z - 0.3], rx, ry, 12), ring([RW, 0, z], rx, ry, 12)])
  slab(orange, RW - 1, RW + 1, [[-tube(57.6), 57.6], [tube(57.6), 57.6], [tube(61), 61], [-tube(61), 61]])
  if (fine) { box(white, RW - 1.5, RW - 0.98, -0.6, 0.6, 58.3, 60.3); for (const [z, r] of [[69, 2.6], [66, 3]]) for (const s of [-1, 1]) box(orange, RW + s * 1.75 - 0.45, RW + s * 1.75 + 0.45, -tube(z) - 1, tube(z) + 1, z - 0.2, z) }

  // ---- the feet: a long beam on two balances, each on a row of bogies
  for (const [c, half, p, w] of [[RW, 28.5, orange, 1.7], [RE, 30.5, blue, 2.1]] as [number, number, Part, number][]) {
    const m = half - 11
    if (p === blue) slab(p, c - w, c + w, [[-m, 5], [m, 5], [m, 8.4], [4.4, 12], [-4.4, 12], [-m, 8.4]])
    else slab(p, c - w, c + w, [[-m - 0.6, 5], [m + 0.6, 5], [m + 1.6, 7], [m + 0.8, 8.6], [-m - 0.8, 8.6], [-m - 1.6, 7]])
    for (const s of [-1, 1]) {
      slab(p, c - w + 0.45, c + w - 0.45, ([[7.2, 2.5], [half, 2.5], [half, 3.9], [m + 1.8, 6.9], [m - 4, 6.9], [7.2, 4.4]] as P2[]).map(([y, z]) => [s * y, z] as P2))
      const n = 8, d = (half - 7.2) / n
      for (let i = 0; i < n; i++) {
        const y = s * (7.2 + d * (i + 0.5)), h = d / 2 - 0.22
        if (!fine) { box(p, c - 1, c + 1, y - h, y + h, 0, 2.55, [true, false]); continue }
        body(p, [[0.75, h], [1.7, h], [2.55, h * 0.45]].map(([z, e]) => rect(c - 1.05, c + 1.05, y - e, y + e, z)), [true, false])
        for (const k of [-1, 1]) { const q = Array.from({ length: 10 }, (_, j) => { const a = (2 * Math.PI * (j + 0.5)) / 10, r = 0.5 / Math.cos(Math.PI / 10); return [y + k * h * 0.52 + r * Math.cos(a), 0.5 + r * Math.sin(a)] as P2 }); slab(dark, c - 0.32, c + 0.32, q) }
      }
    }
  }

  // ---- the trolleys: the large one rides on both girders with its ropes outside, the small one's ropes run through the gap
  const rope = (x: number, y: number, z0: number, z1: number) => { const r = fine ? 0.09 : 0.32; for (const [a, b] of fine ? [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]] : [[0, 0]]) box(dark, x + a - r, x + a + r, y + b - r, y + b + r, z0, z1, [false, false]) }
  const T = -71.5
  box(ochre, T - 4.4, T + 4.4, -14.3, 14.3, 98.9, 104.45, [false, false]); box(orange, T - 4.65, T + 4.65, -14.55, 14.55, 104.25, 104.8)
  body(orange, [rect(T - 4, T + 4, -13.1, 13.1, 97.3), rect(T - 4.4, T + 4.4, -14.3, 14.3, 98.95)])
  for (const s of [-1, 1]) {
    body(orange, [rect(T - 5, T + 5, s * 3.6 - 1.3, s * 3.6 + 1.3, TOP + 0.06), rect(T - 5, T + 5, s * 3.6 - 1.3, s * 3.6 + 1.3, TOP + 1.5)])
    for (const k of [-1, 1]) body(orange, [rect(T + k * 3 - 1.2, T + k * 3 + 1.2, s * 3.6 - 0.9, s * 3.6 + 0.9, TOP + 1.45), rect(T + k * 2.2 - 1.1, T + k * 2.2 + 1.1, s * 5 - 1.1, s * 5 + 1.1, 97.35)], [false, false])
    const y = s * 8.9, x = T + s * 1.6
    rope(x, y, 71.4, 97.35); box(dark, x - 0.75, x + 0.75, y - 0.95, y + 0.95, 70, 71.5)
    box(dark, x - 0.3, x + 0.3, y - 0.3, y + 0.3, 69, 70.05, [false, false])
    slab(orange, x - 0.6, x + 0.6, [[y - 3.9, 67.6], [y + 3.9, 67.6], [y + 3.9, 68.3], [y + 1, 69.1], [y - 1, 69.1], [y - 3.9, 68.3]])
    for (const k of [-1, 1]) { box(orange, x - 0.35, x + 0.35, y + k * 2.7 - 0.35, y + k * 2.7 + 0.35, 66.2, 67.65, [false, false]); box(orange, x - 0.4, x + 0.4, y + k * 2.7 - 1.3, y + k * 2.7 + 1.3, 65.4, 66.25) }
  }
  const M = 67
  box(ochre, M - 6.9, M + 6.9, -4.5, 4.5, 94.2, 97.35, [false, false]); box(orange, M - 7.15, M + 7.15, -4.75, 4.75, 97.15, 97.6)
  body(orange, [rect(M - 5.4, M + 5.4, -4.2, 4.2, TOP + 0.75), rect(M - 6.9, M + 6.9, -4.5, 4.5, 94.25)])
  for (const s of [-1, 1]) for (const k of [-1, 1]) box(orange, M + k * 4 - 1.3, M + k * 4 + 1.3, s * 3.2 - 0.8, s * 3.2 + 0.8, TOP - 0.02, TOP + 0.8, [false, false])
  rope(M, 0, 77.3, TOP + 0.78); box(dark, M - 1, M + 1, -0.75, 0.75, 75.4, 77.4); box(dark, M - 0.35, M + 0.35, -0.35, 0.35, 73.2, 75.45, [false, false])
  body(orange, [[[M - 4.8, 71.6], [M + 4.8, 71.6], [M + 4.8, 72.3], [M + 1.1, 73.3], [M - 1.1, 73.3], [M - 4.8, 72.3]]].flatMap((q) => [-0.6, 0.6].map((y) => q.map(([x, z]) => [x, y, z] as V3))))
  for (const k of [-1, 1]) { box(orange, M + k * 3.9 - 0.35, M + k * 3.9 + 0.35, -0.35, 0.35, 70.4, 71.65, [false, false]); box(orange, M + k * 3.9 - 1.1, M + k * 3.9 + 1.1, -0.4, 0.4, 69.6, 70.45) }
  if (fine) {
    // ribs of the corrugated walls, the doors and the roof railing of the large trolley
    for (let y = -13.6; y <= 13.61; y += 1.36) for (const s of [-1, 1]) box(ochre, T + s * 4.45 - 0.07, T + s * 4.45 + 0.07, y - 0.2, y + 0.2, 98.97, 104.45, [true, false])
    for (let x = -3.6; x <= 3.61; x += 1.2) for (const s of [-1, 1]) box(ochre, T + x - 0.2, T + x + 0.2, s * 14.35 - 0.07, s * 14.35 + 0.07, 98.97, 104.45, [true, false])
    for (let x = -6; x <= 6.01; x += 1.2) for (const s of [-1, 1]) box(ochre, M + x - 0.2, M + x + 0.2, s * 4.55 - 0.07, s * 4.55 + 0.07, 94.27, 97.35, [true, false])
    for (const y of [-9.52, 9.52]) for (const s of [-1, 1]) box(white, T + s * 4.47 - 0.17, T + s * 4.47 + 0.17, y - 0.48, y + 0.48, 99.2, 101.4)
    const f = (a: V3, b: V3) => { const l = len(sub(b, a)), k = Math.round(l / 2.4), d = sub(b, a); for (const z of [0.5, 1]) { const ax = Math.abs(d[0]) > 1; box(dark, Math.min(a[0], b[0]) - (ax ? 0 : 0.04), Math.max(a[0], b[0]) + (ax ? 0 : 0.04), Math.min(a[1], b[1]) - (ax ? 0.04 : 0), Math.max(a[1], b[1]) + (ax ? 0.04 : 0), a[2] + z, a[2] + z + 0.07) } for (let i = 0; i <= k; i++) { const c = plus(a, d, i / k); box(dark, c[0] - 0.04, c[0] + 0.04, c[1] - 0.04, c[1] + 0.04, c[2] - 0.02, c[2] + 1.02, [false, false]) } }
    const a = 4.35, b = 14.25; for (const s of [-1, 1]) { f([T + s * a, -b, 104.8], [T + s * a, b, 104.8]); f([T - a, s * b, 104.8], [T + a, s * b, 104.8]) }
  }

  // ---- on the roof: the cabin at the north-east corner, the small slewing crane, the mast at the west end
  const C: [number, number, number, number] = [86.2, 91.9, 2.2, 5.5]
  box(white, ...C, TOP - 0.02, TOP + 2.7, [false, true])
  if (fine) for (let i = 0; i < 4; i++) { const x = C[0] + 0.5 + i * 1.35; box(dark, x, x + 1.05, C[3] - 0.02, C[3] + 0.12, TOP + 1.15, TOP + 2.2) }
  const J: V3 = [85.2, 1, TOP]
  body(orange, [ring([J[0], J[1], TOP - 0.02], 0.62, 0.62, fine ? 10 : 6), ring([J[0], J[1], 109], 0.62, 0.62, fine ? 10 : 6)], [false, false])
  body(orange, [ring([J[0], J[1], 106.8], 1.5, 1.5, 8), ring([J[0], J[1], 107.05], 1.5, 1.5, 8)])
  // the jib, a plate girder that runs out to a point, with its winch behind
  slab(orange, J[0] - 0.55, J[0] + 0.55, [[J[1] + 6.5, 108.9], [J[1] - 5, 108.9], [J[1] - 15, 110.2], [J[1] - 15, 110.7], [J[1] + 6.5, 110.7]])
  box(orange, J[0] - 1.1, J[0] + 1.1, J[1] + 5, J[1] + 8.5, 109.2, 111.6)
  if (fine) for (const s of [-1, 1]) { box(dark, J[0] + s * 0.5 - 0.04, J[0] + s * 0.5 + 0.04, J[1] - 14.9, J[1] + 5.02, 111.6, 111.67); for (let i = 0; i <= 8; i++) { const y = J[1] - 14.85 + i * 2.45; box(dark, J[0] + s * 0.5 - 0.04, J[0] + s * 0.5 + 0.04, y - 0.04, y + 0.04, 110.68, 111.62, [false, false]) } }
  body(white, [ring([-84.7, 3.4, TOP - 0.02], 0.2, 0.2, 5), ring([-84.7, 3.4, 104.6], 0.12, 0.12, 5)], [false, true])

  // ---- the quay under the rails, down to the dock floor (hidden in the map's ground)
  box(white, RW - 2.6, RW + 1.7, -29.3, 29.3, -QUAY, 0.02); box(white, RE - 1.9, RE + 1.9, -31.3, 31.3, -QUAY, 0.02)
  for (const p of [blue, panel, orange, ochre, dark, white]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += QUAY

  return [
    { part: blue, material: finish('crane-blue', 0x5e9dcb, 0.7) as MaterialSpec },
    { part: panel, material: finish('crane-panel-blue', 0x35609f, 0.75) as MaterialSpec },
    { part: orange, material: finish('crane-orange', 0xcf5f38, 0.75) as MaterialSpec },
    { part: ochre, material: finish('crane-ochre', 0xc6893f, 0.8) as MaterialSpec },
    { part: dark, material: finish('crane-dark', 0x585a5e, 0.8) as MaterialSpec },
    { part: white, material: finish('crane-white', 0xd8d9d5, 0.8) as MaterialSpec },
  ].filter((e) => e.part.triangles)
}
// the rigid leg's north face over the kink
const LEGY = 3.95, legLean = (LEGY - 3.7) / (64 - 11)
const legY = (z: number) => 3.7 + legLean * (z - 11)

for (const fine of [false, true]) {
  const parts = crane(fine), cap = fine ? [40000, 1.5e6] : [5000, 245000]
  const tris = parts.reduce((t, p) => t + p.part.triangles, 0), bytes = writeGlb(ID, parts).length, add = closeUp(parts, roomFor(tris, cap[0], bytes, cap[1]))
  const out = writeGlb(ID, parts); writeFileSync(`models/${ID}${fine ? '.detail' : ''}.glb`, out)
  console.log(fine ? 'detail' : 'low', tris, '+', add, 'triangles', out.length, 'bytes', parts.map((p) => p.material.name + ' ' + p.part.triangles).join(', '))
}
