/**
 * Madame Tussauds New York's signs (opened 2000), 234 West 42nd Street,
 * Times Square, Manhattan. Signage only. Procedural, CC0-1.0.
 *   bun generators/nyc-madame-tussauds-sign.ts
 *
 * What makes it itself (photos below), from the top:
 * 1. a giant gilded hand on the roof that pinches a yellow mast;
 * 2. on the mast the blade, MADAME over TUSSAUD'S, one purple box for each
 *    yellow neon serif capital, 32 m from end to end, edged in red neon and
 *    held off a round glass lift shaft by yellow hoops;
 * 3. beside it a black board with the script logo in gold, under an arrow of
 *    posters, and the logo again on a maroon board to the west;
 * 4. over the doors a drum of mirror glass, wider at the bottom, with a red
 *    underside, ribs and lamps;
 * 5. a silver hand out of a grey disc, over a steel drum on a gold rod with
 *    the logo on both red ends.
 *
 * Lettering: the exception of STYLE.md's "Famous signs", and of the user's
 * sign rework (2026-12-26). See generators/tussauds-letters.ts. The posters,
 * the street screens and the attraction's advert under the logo change, and
 * are blank.
 *
 * Night (n04, n20): the blade's letters glow yellow, its edges red. The
 * red underside, piers and wall are floodlit by the lamps on its ribs. No open
 * night photo shows the script boards or the hands lit, so they are dark.
 *
 * Frame: authored x, y, z with z up, facing -y with the reader's right along
 * +x; bearing 208.55 turns the face to 28.55 (NNE) and +x to WNW. The origin
 * is on the building's 42nd Street wall (OSM way/266143358), the plane y = 0,
 * which runs on to the west; the Candler Building is east of x = -12.7. The
 * lift shaft, the cap over it and the gilded hand stand over the building
 * (y > 0), as the real ones do; all else is in front of the wall.
 *
 * Measured by a joint fit of five cameras (a21, t18, l07, p109, p110; most
 * points within 5 px) scaled to the 2014 USGS lidar, about +-0.3 m; the old
 * model's figures in brackets:
 * - drum centred 2.6 m west of the anchor (1.0 m east), 9.1 m in radius at
 *   the bottom, 8.0 m at the top (it flared upward), 8.0 to 12.6 m (9.0 to
 *   16.2);
 * - blade 15.2 to 47.7 m (17 to 30.5, TUSSAUD'S only), 2.5 m deep and 0.6 m
 *   thick, its west face 3.25 m west;
 * - lidar: the cap 7.6 m across, top 48.0; the hand's back 54.8, its wrist
 *   52.8, three groups of fingers reaching 4 m over the street at 50 to 52;
 * - silver hand and steel drum: joints triangulated from three photos within
 *   0.2 m; disc centred 10.2 m west, 6.2 m up (7.9 and 6.5).
 * Estimated: the undersides of the hands, the shaft's inside, the lift, the core under the cap and the block over it.
 *
 * Metal: the gilded hand only, whose worn leaf shines in p109; matte in the
 * low model, where the painted mast shares its colour. The silver
 * hand is painted; the drum is mirror glass, so `glass`.
 *
 * Photos (Wikimedia Commons; EVIDENCE):
 * - p109, p110 "At New York City 2023 109.jpg" (110), Mike Peel, CC BY-SA 4.0,
 *   March 2023: the newest open photos.
 *   https://commons.wikimedia.org/wiki/File:At_New_York_City_2023_109.jpg
 *   https://commons.wikimedia.org/wiki/File:At_New_York_City_2023_110.jpg
 * - a21 "Madame Tussauds New York (51494328416).jpg", Ajay Suresh, CC BY 2.0.
 *   https://commons.wikimedia.org/wiki/File:Madame_Tussauds_New_York_(51494328416).jpg
 * - o01, o02 "Times Sq Oct 2021 01.jpg" (02), Epicgenius, CC BY-SA 4.0: the
 *   hand and the blade's east face.
 *   https://commons.wikimedia.org/wiki/File:Times_Sq_Oct_2021_02.jpg
 * - t18 "42nd St 7th 8th Avs Mid td (2018-05-18) 07 - Madame Tussauds.jpg",
 *   Tdorante10, CC BY-SA 4.0: the script logo.
 *   https://commons.wikimedia.org/wiki/File:42nd_St_7th_8th_Avs_Mid_td_(2018-05-18)_07_-_Madame_Tussauds.jpg
 * - l07 "0480New York City Madame Tussauds.JPG", Laslovarga, CC BY-SA 3.0.
 *   https://commons.wikimedia.org/wiki/File:0480New_York_City_Madame_Tussauds.JPG
 * - n04 "42nd Street in New York.jpg", Robert Parma, CC BY-SA 3.0 (2004).
 *   https://commons.wikimedia.org/wiki/File:42nd_Street_in_New_York.jpg
 * - n20 "42nd Street on a Saturday Night during COVID-19.jpg", Vladislav
 *   Grubman, CC BY-SA 4.0 (March 2020).
 *   https://commons.wikimedia.org/wiki/File:42nd_Street_on_a_Saturday_Night_during_COVID-19.jpg
 *
 * Doubts: nothing open is newer than March 2023. The wall round the doors
 * was white in a21 and red in p110; the later one is drawn.
 */
import { cross, Part, sub, type V3, writeGlb } from './mesh'
import { finish, PALETTE } from './palette'
import { strokes } from './lettering'
import { outlines } from './outline-letters'
import { bead, box, face, strut, wall } from './nyc-two-times-square-signs'
import { script, SERIF } from './tussauds-letters'

const ID = 'nyc-madame-tussauds-sign'
const FRONT = wall([0, 0], [1, 0]) // s = x, d = out toward the street, -y
const unit = (v: V3): V3 => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] }
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]

/** A joint of a limb: its centre, and its half width and half height across it. */
type Joint = [x: number, y: number, z: number, w: number, h: number]
/** A smooth fleshy limb along joints, with rounded ends, or the first one `cut` flat; `up` is the back of the hand. */
function limb(p: Part, j: Joint[], n: number, sub2: number, up: V3 = [0, 0, 1], cut = false) {
  const at = (t: number): Joint => { // Catmull-Rom through the joints
    const i = Math.min(j.length - 2, Math.floor(t)), f = t - i, g = (k: number) => j[Math.max(0, Math.min(j.length - 1, k))]
    return [0, 1, 2, 3, 4].map((k) => { const [a, b, c, d] = [g(i - 1)[k], g(i)[k], g(i + 1)[k], g(i + 2)[k]]; return 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f * f * f) }) as Joint
  }
  const m = (j.length - 1) * sub2, path = Array.from({ length: m + 1 }, (_, i) => at((i * (j.length - 1)) / m))
  const rings: { c: V3; q: V3[] }[] = []
  const ring = (c: Joint, d: V3, k: number, push: number) => {
    const s = unit(cross(d, up)), t = unit(cross(s, d)), o = add([c[0], c[1], c[2]], d, push)
    rings.push({ c: o, q: Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n; return add(add(o, s, Math.cos(a) * c[3] * k), t, Math.sin(a) * c[4] * k) }) })
  }
  const dir = (i: number): V3 => unit(sub(path[Math.min(m, i + 1)].slice(0, 3) as V3, path[Math.max(0, i - 1)].slice(0, 3) as V3))
  const d0 = dir(0), d1 = dir(m), r0 = Math.min(path[0][3], path[0][4]), r1 = Math.min(path[m][3], path[m][4])
  if (!cut) ring(path[0], d0, 0.55, -0.75 * r0)
  path.forEach((c, i) => ring(c, dir(i), 1, 0))
  ring(path[m], d1, 0.62, 0.8 * r1)
  const nrm = (r: number, i: number): V3 => {
    const q = rings[r].q, a = rings[Math.max(0, r - 1)].q[i], b = rings[Math.min(rings.length - 1, r + 1)].q[i]
    const v = unit(cross(sub(q[(i + 1) % n], q[(i + n - 1) % n]), sub(b, a))), out = sub(q[i], rings[r].c)
    return v[0] * out[0] + v[1] * out[1] + v[2] * out[2] < 0 ? [-v[0], -v[1], -v[2]] : v
  }
  const N = rings.map((_, r) => rings[r].q.map((_, i) => nrm(r, i))), z = [[0, 0], [0, 0], [0, 0]]
  for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < n; i++) {
    const k = (i + 1) % n, a = rings[r].q, b = rings[r + 1].q
    p.tri(a[i], a[k], b[k], z[0], z[1], z[2], [N[r][i], N[r][k], N[r + 1][k]])
    p.tri(a[i], b[k], b[i], z[0], z[1], z[2], [N[r][i], N[r + 1][k], N[r + 1][i]])
  }
  for (const [r, d] of [[0, [-d0[0], -d0[1], -d0[2]]], [rings.length - 1, d1]] as [number, V3][]) face(p, rings[r].q, d)
}
/** Points of a round plan centred (cx, cy), from its east end at the wall round the street side to the west. */
function bow(cx: number, cy: number, r: number, y1: number, n: number): [number, number][] {
  const a = Math.asin(Math.max(-1, Math.min(1, (y1 - cy) / r))), a0 = Math.PI - a, a1 = 2 * Math.PI + a
  return Array.from({ length: n + 1 }, (_, i) => { const t = a0 + ((a1 - a0) * i) / n; return [cx + r * Math.cos(t), cy + r * Math.sin(t)] })
}
/** A strip between two lines of points, smooth across, facing away from (cx, cy); `down` for an underside. */
function sheet(p: Part, a: V3[], b: V3[], c: [number, number], inward = false) {
  for (let i = 0; i < a.length - 1; i++) {
    const m: V3 = [a[i][0] + a[i + 1][0] - 2 * c[0], a[i][1] + a[i + 1][1] - 2 * c[1], 0]
    face(p, [a[i], a[i + 1], b[i + 1], b[i]], inward ? [0, 0, -1] : m)
  }
}

export function build(det: boolean) {
  const mirror = new Part(), column = new Part(), red = new Part(), letters = new Part(), purple = new Part(), yellow = new Part(), tube = new Part()
  const gilt = new Part(), silver = new Part(), dark = new Part(), screens = new Part(), maroon = new Part()
  const Y1 = -0.1, n = det ? 28 : 14

  // ---- the drum of mirror glass
  const C: [number, number] = [2.6, 4.1]
  const low = (z: number, r = 9.1) => bow(2.6, 4.1, r, Y1, n).map(([x, y]): V3 => [x, y, z])
  const topZ = (x: number, y: number) => 12.5 - 0.1 * (x - 3) - 0.05 * y, top = bow(2.8, 3.7, 8.0, Y1, n).map(([x, y]): V3 => [x, y, topZ(x, y)])
  const mixed = (k: number, o = 0) => low(8).map((p, i): V3 => { const q = top[i], f: V3 = [p[0] - C[0], p[1] - C[1], 0], l = Math.hypot(...f); return [p[0] + (q[0] - p[0]) * k + (f[0] / l) * o, Math.min(Y1, p[1] + (q[1] - p[1]) * k + (f[1] / l) * o), p[2] + (q[2] - p[2]) * k] })
  sheet(mirror, low(8), top, C)
  face(silver, top, [0, 0, 1])
  if (det) { // the steel skirt and lip, and the joints of the glass
    for (const [k0, k1, o] of [[0, 0.03, 0.05], [0.2, 0.215, 0.02], [0.6, 0.615, 0.02], [0.985, 1, 0.05]]) sheet(silver, mixed(k0, o), mixed(k1, o), C)
    const a = mixed(0.03, 0.02), b = mixed(0.985, 0.02)
    for (let i = 2; i < n; i += 2) strut(silver, a[i], b[i], 0.03)
  }
  // its red underside, rising to the round canopy over the doors
  const inner = bow(3.45, 1.2, 3.5, Y1, n).map(([x, y]): V3 => [x, y, 6.25])
  sheet(red, inner, low(8), C, true)
  sheet(silver, inner.map(([x, y]): V3 => [x, y, 6.05]), inner, [3.45, 1.2])
  face(silver, inner.map(([x, y]): V3 => [x, y, 6.05]), [0, 0, -1])
  for (const k of det ? [5, 9, 14, 19, 23] : [3, 7, 11]) { // ribs with their lamps
    const a = add(inner[k], [0, 0, 0.05]), b = add(low(8)[k], [0, 0, -0.12])
    if (det) strut(red, a, b, 0.12)
    for (let i = 0; i < (det ? 7 : 3); i++) { const t = (i + 0.7) / (det ? 7.4 : 3.4); bead(letters, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - 0.17], det ? 0.07 : 0.13) }
  }

  // ---- the front under it: red wall, piers with their screens, dark doors
  face(red, [[-5.1, Y1 - 0.02, 5.1], [12.1, Y1 - 0.02, 3.76], [12.1, Y1 - 0.02, 8.05], [-5.1, Y1 - 0.02, 8.05]], [0, -1, 0])
  face(dark, [[-5.1, Y1, 0], [12.1, Y1, 0], [12.1, Y1, 3.76], [-5.1, Y1, 5.1]], [0, -1, 0])
  for (const [x0, x1] of [[0.1, 2.5], [5.2, 7.6]]) {
    box(red, FRONT, x0, x1, 0, 6.2, -Y1, 1.45, 'btu')
    if (det) face(screens, [[x0 + 0.1, -1.48, 0.4], [x1 - 0.1, -1.48, 0.4], [x1 - 0.1, -1.48, 5.1], [x0 + 0.1, -1.48, 5.1]], [0, -1, 0])
  }

  // ---- the lift shaft and the cap the gilded hand rests on
  const shaft = (r: number, z: number, k: number) => bow(3.4, 0.4, r, Y1, k).map(([x, y]): V3 => [x, y, z])
  const m = det ? 14 : 8
  sheet(column, shaft(2.6, 12.2, m), shaft(2.6, 36, m), [3.4, 0.4])
  face(column, shaft(2.6, 36, m), [0, 0, 1])
  sheet(column, shaft(1.9, 36, m), shaft(1.9, 44, m), [3.4, 0.4])
  if (det) {
    for (const z of [16.6, 20.2, 23.8, 27.4, 31, 34.6]) sheet(silver, shaft(2.63, z, m), shaft(2.63, z + 0.45, m), [3.4, 0.4])
    for (const i of [5, 9]) box(dark, wall([shaft(2.6, 0, m)[i][0], shaft(2.6, 0, m)[i][1]], [shaft(2.6, 0, m)[i][0] + 1, shaft(2.6, 0, m)[i][1]]), -0.12, 0.12, 12.4, 43.9, -0.2, 0.1, 'btu')
    // the lift, high in its shaft (p109)
    const cab = bow(4.4, -1.7, 1.0, -0.9, 8), P = (z: number) => cab.map(([x, y]): V3 => [x, y, z])
    sheet(mirror, P(37.6), P(39.8), [4.4, -1.7]); sheet(silver, P(39.8), P(40.1), [4.4, -1.7]); sheet(silver, P(37.2), P(37.6), [4.4, -1.7]); face(silver, P(40.1), [0, 0, 1]); face(silver, P(37.2), [0, 0, -1])
  }
  // closed behind, and a concrete core up to the cap, in case the map draws the building low
  for (const [q, z0, z1] of [[2.6, 12.2, 36], [1.9, 36, 44]]) { const e = shaft(q, 0, m); face(column, [[e[0][0], Y1, z0], [e[m][0], Y1, z0], [e[m][0], Y1, z1], [e[0][0], Y1, z1]], [0, 1, 0]) }
  box(silver, FRONT, 0.9, 5.4, 36, 43.9, -5.5, -0.9, 'fut'); face(silver, [[0.9, 0.9, 36], [5.4, 0.9, 36], [5.4, 0.9, 43.9], [0.9, 0.9, 43.9]], [0, -1, 0]); face(silver, [[0.9, 0.9, 36], [5.4, 0.9, 36], [5.4, 5.5, 36], [0.9, 5.5, 36]], [0, 0, -1])
  face(mirror, [top[0], top[n], low(8)[n], low(8)[0]], [0, 1, 0])
  const cap = Array.from({ length: det ? 24 : 12 }, (_, i): [number, number] => { const t = (2 * Math.PI * i) / (det ? 24 : 12); return [3.1 + 3.8 * Math.cos(t), 3.1 + 3.8 * Math.sin(t)] })
  silver.loft([cap.map(([x, y]): V3 => [x, y, 43.8]), cap.map(([x, y]): V3 => [x, y, 48])])
  silver.cap(cap.map(([x, y]): V3 => [x, y, 48]), true); (det ? dark : silver).cap(cap.map(([x, y]): V3 => [x, y, 43.8]), false)

  // ---- the gilded hand: wrist at the back, fingers over the street
  const k = det ? 12 : 7, g = det ? 4 : 2
  limb(gilt, [[4.1, 7.2, 51.1, 1.6, 1.75], [3.6, 5.2, 51.6, 1.8, 1.8], [2.8, 3.2, 52.3, 2.5, 1.85], [2.1, 1.2, 53.1, 2.5, 1.55]], k + 2, g, [0, 0, 1], true) // wrist and palm
  limb(gilt, [[4.4, 4.2, 51.2, 1.1, 1.3], [4.6, 1.6, 50.9, 1.0, 1.1], [4.2, -0.6, 50.8, 0.85, 0.92], [3.75, -2.7, 50.8, 0.75, 0.75]], k, g) // thumb, west of the mast
  limb(gilt, [[2.5, 1.6, 53.2, 1.05, 1.2], [2.4, -0.4, 52.8, 0.92, 0.95], [2.25, -2.0, 51.7, 0.82, 0.82], [2.15, -3.2, 50.4, 0.66, 0.64]], k, g) // index, east of it
  limb(gilt, [[1.0, 1.8, 52.7, 1.1, 1.1], [-0.2, -0.2, 51.3, 0.92, 0.88], [-1.1, -1.9, 50.8, 0.8, 0.76], [-1.7, -3.1, 50.6, 0.62, 0.58]], k, g)
  limb(gilt, [[0.2, 2.4, 51.8, 1.0, 1.0], [-1.3, 0.7, 50.2, 0.85, 0.82], [-2.3, -0.7, 49.6, 0.74, 0.7], [-3.0, -1.8, 49.3, 0.56, 0.52]], k, g)
  if (det) limb(gilt, [[0.2, 3.4, 51.2, 0.95, 0.95], [-1.5, 2.2, 49.7, 0.75, 0.72], [-2.7, 1.1, 48.9, 0.62, 0.6], [-3.4, 0.2, 48.6, 0.48, 0.46]], k, g)

  box(silver, FRONT, 2.2, 5.2, 48, 50.6, -6.6, -3.0, 'u') // the block it is bolted to, hidden in the photos

  // ---- the mast, its hoops, and the blade
  strut(yellow, [2.95, -2.65, 14.9], [2.95, -2.65, 52.4], 0.17)
  for (const z of [37.4, 33.7, 19.8, 15.5]) {
    const a = bow(3.3, 0.05, 2.95, Y1, det ? 14 : 8), b = bow(3.3, 0.05, 2.75, Y1, det ? 14 : 8), P = (q: [number, number][], h: number) => q.map(([x, y]): V3 => [x, y, z + h])
    sheet(yellow, P(a, -0.18), P(a, 0.18), [3.3, 0.05])
    for (let i = 0; i < a.length - 1; i++) for (const h of [-0.18, 0.18]) face(yellow, [P(a, h)[i], P(a, h)[i + 1], P(b, h)[i + 1], P(b, h)[i]], [0, 0, h])
    if (det) for (let i = 0; i < a.length - 1; i++) face(yellow, [P(b, -0.18)[i], P(b, -0.18)[i + 1], P(b, 0.18)[i + 1], P(b, 0.18)[i]], [3.3 - b[i][0], 0.05 - b[i][1], 0])
  }
  const BX = 2.95, BT = 0.3, YI = -2.88, YO = -5.35, CAP = 1.6
  for (const [word, z0, z1] of [['MADAME', 34.98, 47.7], ["TUSSAUD'S", 15.16, 32.47]] as [string, number, number][]) {
    const cells = word === 'MADAME' ? [...word] : ['T', 'U', 'S', 'S', 'A', 'U', 'D', "'S"], pitch = (z1 - z0) / cells.length
    if (!det) box(purple, wall([BX, 0], [BX + 1, 0]), -BT, BT, z0, z1, -YI, -YO)
    else box(dark, wall([BX, 0], [BX + 1, 0]), -BT + 0.08, BT - 0.08, z0 + 0.05, z1 - 0.05, -YI + 0.05, -YO - 0.05)
    for (const [i, cell] of cells.entries()) {
      const zt = z1 - i * pitch, zb = zt - pitch
      if (det) box(purple, wall([BX, 0], [BX + 1, 0]), -BT, BT, zb + 0.07, zt - 0.07, -YI, -YO)
      for (const s of [-1, 1]) for (const c of cell) {
        const [w, glyph] = SERIF[c], off = cell.length > 1 ? (c === "'" ? -0.42 : 0.08) : 0 // the apostrophe hangs before the last S
        outlines(letters, glyph, { depth: det ? 0.09 : 0.04, flat: !det, place: (u, v, d) => [BX + s * (BT + d), (YI + YO) / 2 + s * (u - w / 2 + off) * CAP, (zt + zb) / 2 + (v - 0.5) * CAP] })
      }
    }
    if (det) { // red tubes down the street edge and under the foot
      for (const e of [-1, 1]) {
        strut(tube, [BX + e * BT, YO - 0.02, z0], [BX + e * BT, YO - 0.02, z1], 0.045)
        strut(tube, [BX + e * BT, YI, z0 + 0.02], [BX + e * BT, YO, z0 + 0.02], 0.045)
      }
    }
  }

  const disc = det ? dark : silver
  // ---- the silver hand, its disc, and the steel drum it holds
  const round = (r: number, y: number, c = det ? 24 : 14): V3[] => Array.from({ length: c }, (_, i) => { const a = (2 * Math.PI * i) / c; return [10.2 + 1.55 * r * Math.cos(a), y, 6.2 + 1.42 * r * Math.sin(a)] })
  { const a = round(1, Y1 - 0.02), b = round(1, -0.4); for (let i = 0; i < a.length; i++) { const j = (i + 1) % a.length; face(disc, [a[i], a[j], b[j], b[i]], [a[i][0] + a[j][0] - 20.4, 0, a[i][2] + a[j][2] - 12.4]) } face(disc, b, [0, -1, 0]) }
  const back: V3 = [0, -1, 0.25], f = det ? 10 : 6, h = det ? 3 : 1
  limb(silver, [[10.6, -0.35, 5.95, 0.68, 0.6], [10.25, -1.2, 6.15, 0.8, 0.58], [9.85, -1.7, 6.25, 0.92, 0.42]], f + 2, det ? 3 : 2, back)
  limb(silver, [[9.85, -1.6, 6.8, 0.34, 0.36], [9.25, -1.95, 6.8, 0.31, 0.32], [8.4, -1.95, 6.42, 0.27, 0.28], [7.65, -1.86, 6.1, 0.2, 0.2]], f, h, back)
  limb(silver, [[10.0, -1.7, 6.4, 0.34, 0.36], [9.45, -2.05, 6.35, 0.31, 0.32], [8.55, -2.15, 5.75, 0.27, 0.28], [7.85, -2.0, 5.22, 0.2, 0.2]], f, h, back)
  limb(silver, [[10.15, -1.7, 6.0, 0.33, 0.36], [9.75, -2.15, 5.9, 0.3, 0.32], [8.95, -2.45, 5.35, 0.27, 0.28], [8.25, -2.4, 4.92, 0.2, 0.2]], f, h, back)
  limb(silver, [[10.25, -1.5, 5.7, 0.3, 0.33], [10.05, -1.95, 5.45, 0.27, 0.28], [9.55, -2.4, 4.92, 0.23, 0.24], [9.15, -2.45, 4.48, 0.17, 0.17]], f, h, back)
  const A: V3 = [7.45, -2.1, 3.88], B: V3 = [9.09, -2.4, 3.88], ax = unit(sub(B, A)), side: V3 = [-ax[1], ax[0], 0], R = 0.95, c = det ? 24 : 12
  const hoop = (t: number, r = R) => Array.from({ length: c }, (_, i): V3 => { const a = (2 * Math.PI * i) / c; return add(add(add(A, sub(B, A), t), side, r * Math.cos(a)), [0, 0, 1], r * Math.sin(a)) })
  const barrel = (p: Part, t0: number, t1: number, r = R) => { const a = hoop(t0, r), b = hoop(t1, r), o = add(A, sub(B, A), t0); for (let i = 0; i < c; i++) { const j = (i + 1) % c, q = add(add(a[i], a[j]), o, -2); face(p, [a[i], a[j], b[j], b[i]], q) } }
  barrel(silver, 0, 0.3); barrel(yellow, 0.3, 0.55, R + 0.01); barrel(silver, 0.55, 1)
  face(red, hoop(1), ax); face(red, hoop(0), [-ax[0], -ax[1], 0])
  strut(yellow, [7.87, -2.2, 4.7], [7.87, -2.2, 7.9], 0.07)

  // ---- the script logo: on its black board, on the maroon board, on the drum's ends
  if (det) {
    box(dark, FRONT, -5.4, 0.1, 15.3, 22.6, -Y1, 0.45)
    const big = script(5, true), few = script(3, false), [cx, cz] = big.centre
    const on = (x: number, z: number, w: number): V3 => [x, -0.46 - w, z]
    strokes(yellow, big.paths, { width: 0.105, depth: 0.14, place: on }); strokes(yellow, big.small, { width: 0.055, depth: 0.1, flat: true, place: on })
    outlines(yellow, [{ ring: big.star }], { depth: 0.14, place: on })
    // the arrow of posters over it, edged in red tubes
    const arrow: [number, number][] = [[-5.2, 25.6], [-3.0, 22.65], [-1.25, 25.7], [-1.25, 38.7], [-5.2, 38.7]]
    face(screens, arrow.map(([x, z]): V3 => [x, -0.85, z]), [0, -1, 0])
    face(dark, arrow.map(([x, z]): V3 => [x, Y1, z]), [0, 1, 0])
    for (const [i, q] of arrow.entries()) {
      const r = arrow[(i + 1) % 5], nn: V3 = [r[1] - q[1], 0, q[0] - r[0]]
      face(dark, [[q[0], Y1, q[1]], [r[0], Y1, r[1]], [r[0], -0.85, r[1]], [q[0], -0.85, q[1]]], nn)
      strut(tube, [q[0], -0.87, q[1]], [r[0], -0.87, r[1]], 0.05)
    }
    box(maroon, FRONT, 10.0, 15.8, 31.4, 38.0, 1.85, 2.1)
    for (const x of [10.8, 15]) for (const z of [32.4, 37]) strut(dark, [x, Y1, z], [x, -1.85, z], 0.07)
    strokes(yellow, few.paths, { width: 0.1, depth: 0, flat: true, place: (x, z) => [12.9 + (x - cx) * 1.1, -2.13, 34.9 + (z - cz) * 1.1] })
    outlines(yellow, [{ ring: few.star }], { depth: 0, flat: true, place: (x, z) => [12.9 + (x - cx) * 1.1, -2.13, 34.9 + (z - cz) * 1.1] })
    for (const s of [0, 1]) { // reading from outside each end
      const o = add(s ? B : A, ax, s ? 0.02 : -0.02), rt: V3 = s ? side : [-side[0], -side[1], 0]
      strokes(yellow, few.paths, { width: 0.13, depth: 0, flat: true, place: (x, z) => add(add(o, rt, (x - cx + 0.12) * 0.36), [0, 0, 1], 0.12 + (z - cz) * 0.36) })
    }
  }
  return { mirror, column, red, letters, purple, yellow, gilt, silver, dark, screens, tube, maroon }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  if (!det) { // six materials: the shaft and the doors are glass too, the mast the hand's gilt
    for (const [to, from] of [[m.mirror, m.column], [m.mirror, m.dark], [m.gilt, m.yellow]]) { to.pos.push(...from.pos); to.nrm.push(...from.nrm); to.uv.push(...from.uv); from.pos = [] }
  }
  const parts = [
    { part: m.mirror, material: { ...PALETTE.glass, color: det ? 0xb7c3cd : 0x9fb0be } },
    // lit by the lamps under the drum: brightest on the underside and the piers
    { part: m.red, material: { ...finish('tussauds-red', 0xc9303a), floodlight: (p: V3, n: V3) => (n[2] < -0.3 ? 0.9 : p[1] < -0.5 ? 0.7 : 0.45) } },
    { part: m.tube, material: finish('neon-tussauds-red', 0xe0403c) },
    { part: m.letters, material: finish('neon-tussauds-gold', 0xf0b92c) },
    { part: m.purple, material: finish('tussauds-purple', 0x5d558f) },
    { part: m.gilt, material: det ? finish('tussauds-gilt', 0xb58f4e, 0.42, 1) : finish('tussauds-gilt', 0xc79c45) },
    { part: m.silver, material: finish('tussauds-silver', 0xbabec4, 0.45) },
    { part: m.column, material: finish('glass-shaft', 0x35536f) },
    { part: m.dark, material: finish('tussauds-dark', 0x3f434c) },
    { part: m.yellow, material: finish('tussauds-mast', 0xe2b440) },
    { part: m.maroon, material: finish('tussauds-maroon', 0x9c2a36) },
    { part: m.screens, material: finish('neon-tussauds-screen', 0xa9cde6) },
  ].filter((x) => x.part.pos.length)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  let top = 0
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) top = Math.max(top, part.pos[i])
  const glb = writeGlb('Madame Tussauds New York Sign', parts, {
    license: 'CC0-1.0', bearing: 208.55, elevation: 0, height: top,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', replaces: [],
  })
  console.log(`${ID}${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes, top ${top.toFixed(2)}, ${parts.length} materials; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (triangles > (det ? 40000 : 5000) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
