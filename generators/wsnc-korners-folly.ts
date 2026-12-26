/**
 * Körner's Folly, 413 South Main Street, Kernersville, NC (1880):
 * procedural, CC0-1.0. Jule Gilmer Körner's house: a brick cube under two
 * crossed, very steep gables, with white flat eaves on its four corners, tall
 * chimneys topped by clusters of flues, blind arches, timber porches and a
 * little castle gateway.
 * bun generators/wsnc-korners-folly.ts  (writes the low and detail GLBs)
 *
 * OSM way/487838751 (named and addressed there). Bearing -42.8: y points to
 * the street front (north-west), x north-east. The generator works about the
 * house's own centre and shifts to the outline's centroid (-80.0787949,
 * 36.1152265) at the end. Elevation 0.
 *
 * Plan (published): HABS NC-208, ten measured drawings by Joseph Bickett Bass,
 * 1961: https://commons.wikimedia.org/wiki/Category:K%C3%B6rner%27s_Folly .
 * The house is 44 ft square and 48 ft 2 in over the roofs. The sheets are
 * stamped as not up to HABS standards, and their walls come out 0.7 m too low.
 * Heights (measured): USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017) at
 * 0.5 m, in metres above 304.84 m; Z() takes off 0.2, the lowest
 * ground at the street. Corner eaves 9.42, both ridges 16.28, porch roofs 3.8,
 * kitchen 5.0, castle wall 5.5. Drawing heights are stretched to fit between them.
 * Checked with a camera fitted to nine roof corners of the 2020 photo (4 px
 * error), which also gives the chimneys' present tops and the south-west
 * windows; the north-east windows are scaled from the Highsmith photo.
 *
 * Photos (evidence, https://commons.wikimedia.org/wiki/File:...):
 *  Korner's_Folly_-_Kernersville.jpg, Upstateherd, CC BY-SA 4.0 (2020, from
 *    the west: present colours, shingles, shutters)
 *  Korner's_Folly_Kernersville_NC_Jan_2015.jpg, Pubdog, CC BY-SA 4.0 (west)
 *  LCCN2011633040, LCCN2011635590 (north) and LCCN2011633856 (north-east),
 *    Carol M. Highsmith, public domain: red metal roof, since replaced
 *  HABS NC,34-KERN,1-1 to 1-5, public domain: front, sides and rear, 1960s
 * NC OneMap state orthophoto (terms: free and unrestricted use).
 * Look-only: none.
 *
 * Estimated: the two rear chimneys' present tops (from the Highsmith photo),
 * the rear canopy, and the rear openings, whose only photo is the HABS one.
 * Left out: brick coursing, downpipes, stovepipe and chimney stays, the sign's
 * lettering, air-conditioning units, the separate privy (way/487838750) and
 * the gate piers.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, flatShape, extrudeShape, archShape, archBand, arc, disc, lathe, onFace, prism, capRing } from './sea-tacoma-union-station'
import { box } from './nash-tennessee-state-capitol'
import { prismX, prismY, beam } from './ral-holy-name-of-jesus-cathedral'
import { bar, solid, writePair } from './wsnc-home-moravian-church'
import { ring } from './wsnc-centenary-church'

const Z = (l: number) => l - 0.2
const H = 6.7, K = 7.34, G = 3.14 // half the house, half the roofs, half a gable
const DECK = 9.42, SOF = 9.1, RIDGE = 16.28
const DX = 0.2, DY = -0.6 // the house's centre from the anchor

function build(detail: boolean) {
  const brick = new Part(), shingle = new Part(), trim = new Part(), win = new Part(), green = new Part(), stone = new Part()
  const nw: Face = { o: [0, H, 0], n: [0, 1] } // the front; s = -x
  const se: Face = { o: [0, -H, 0], n: [0, -1] } // s = x
  const ne: Face = { o: [H, 0, 0], n: [1, 0] } // s = y
  const sw: Face = { o: [-H, 0, 0], n: [-1, 0] } // s = -y
  const n = detail ? 10 : 5

  /** Straight bands of brick along a polyline on a face. */
  const line = (f: Face, pts: XY[], t = 0.18, d = 0.15) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [a, b] = [pts[i], pts[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      const u = -(b[1] - a[1]) / l * t / 2, v = (b[0] - a[0]) / l * t / 2
      extrudeShape(brick, f, [[a[0] - u, a[1] - v], [b[0] - u, b[1] - v], [b[0] + u, b[1] + v], [a[0] + u, a[1] + v]], 0, d)
    }
  }
  /** An arched sash, with its shutters folded back: 'l', 'r' or both. */
  const window = (f: Face, s: number, w: number, z0: number, z1: number, sh = '') => {
    const r = w / 2, shape = (e: number) => archShape(s, w + 2 * e, Z(z0) - e, Z(z1) - r, detail ? 10 : 6)
    if (detail) extrudeShape(trim, f, shape(0.12), 0, 0.04); else flatShape(trim, f, shape(0.14), 0.04)
    flatShape(win, f, shape(0), 0.06)
    if (detail) { // plain one-over-one sashes: a meeting rail and a sill
      const zm = (Z(z0) + Z(z1)) / 2
      flatShape(trim, f, bar(s - r, zm - 0.045, s + r, zm + 0.045), 0.08)
      extrudeShape(trim, f, bar(s - r - 0.18, Z(z0) - 0.22, s + r + 0.18, Z(z0) - 0.1), 0, 0.12)
    }
    for (const k of [-1, 1]) {
      if (!sh.includes(k < 0 ? 'l' : 'r')) continue
      // each leaf is half the arch, so its free edge stands up like a horn
      const e = s + k * (r + 0.14), top = arc(0, 0, r, 0, 90, detail ? 5 : 3).map(([x, z]) => [e + k * (r - x), Z(z1) - r + z] as XY)
      const leaf: XY[] = [[e, Z(z0)], ...top, [e + k * r, Z(z0)]]
      if (!detail) { flatShape(green, f, leaf, 0.06); continue }
      extrudeShape(green, f, leaf, 0, 0.07)
      for (let z = Z(z0) + 0.16; z < Z(z1) - r - 0.05; z += 0.19) extrudeShape(green, f, bar(e + k * r / 2 - r * 0.36, z, e + k * r / 2 + r * 0.36, z + 0.09), 0.07, 0.1)
    }
  }

  // ============================================================ the cube and its crossed gables
  box(brick, -H, -H, H, H, 0, Z(SOF), null)
  const k = (RIDGE - DECK) / G, inner = RIDGE - 0.46, xi = (inner - SOF) / k
  const lining: XY[] = [[-G, Z(DECK)], [0, Z(RIDGE)], [G, Z(DECK)], [G, Z(SOF)], [xi, Z(SOF)], [0, Z(inner)], [-xi, Z(SOF)], [-G, Z(SOF)]]
  const skin: XY[] = [[-G - 0.03, Z(DECK)], [0, Z(RIDGE) + 0.09], [G + 0.03, Z(DECK)], [G - 0.04, Z(DECK)], [0, Z(RIDGE) - 0.03], [-G + 0.04, Z(DECK)]]
  const gable: XY[] = [[-xi, Z(SOF)], [xi, Z(SOF)], [0, Z(inner)]]
  for (const p of [prismX, prismY]) { p(trim, -K, K, lining); p(shingle, -K + 0.05, K - 0.05, skin); p(brick, -H, H, gable) }
  for (const a of [-1, 1]) for (const b of [-1, 1]) {
    const x0 = Math.min(a * 3.1, a * K), y0 = Math.min(b * 3.1, b * K), w = K - 3.1
    box(trim, x0, y0, x0 + w, y0 + w, Z(SOF), Z(DECK))
    if (detail) { // the sunk panels of the fascia, drawn as a raised lip and stiles
      box(trim, x0 - (a < 0 ? 0.05 : 0), y0 - (b < 0 ? 0.05 : 0), x0 + w + (a > 0 ? 0.05 : 0), y0 + w + (b > 0 ? 0.05 : 0), Z(DECK) - 0.07, Z(DECK) + 0.02)
    }
  }
  // the little platform where the ridges cross
  for (const [q, z0, z1] of [[0.72, -1.6, 0.08], [0.88, 0.08, 0.2]]) {
    const d: XY[] = [[q, 0], [0, q], [-q, 0], [0, -q]]
    prism(shingle, shingle, d, Z(RIDGE) + z0, Z(RIDGE) + z1); capRing(shingle, d, Z(RIDGE) + z0, false)
  }

  // ============================================================ chimneys
  const flue = (x: number, y: number, r: number, z0: number, z1: number) => {
    const m = detail ? 10 : 6
    lathe(stone, x, y, detail ? [[r, Z(z0)], [r, Z(z1) - 0.16], [r * 1.35, Z(z1) - 0.12], [r * 1.35, Z(z1)]] : [[r, Z(z0)], [r, Z(z1)]], m)
    disc(stone, x, y, detail ? r * 1.35 : r, Z(z1), m)
  }
  const stage = (x: number, y: number, w: number, d: number, z0: number, z1: number) => box(brick, x - w / 2, y - d / 2, x + w / 2, y + d / 2, Z(z0), Z(z1))
  for (const [y, top, ft] of [[5.4, 15.0, 16.45], [-4.0, 14.85, 16.25]]) { // the two over the lawn
    stage(-5.95, y, 0.86, 1.32, DECK, 11.9); stage(-5.95, y, 0.68, 1.08, 11.9, top)
    if (detail) { stage(-5.95, y, 0.77, 1.2, 11.9, 12.05); stage(-5.95, y, 0.78, 1.18, 13.2, 13.4); stage(-5.95, y, 0.78, 1.18, top - 0.3, top - 0.1) }
    ;[0.34, 0, -0.34].forEach((o, i) => flue(-5.95, y + o, 0.13, top - 0.05, ft - 0.2 * i))
  }
  stage(3.5, 5.9, 0.95, 0.72, DECK, 9.95); stage(3.5, 5.9, 0.76, 0.6, 9.95, 13.9) // the front one
  ;[0.24, 0, -0.24].forEach((o, i) => flue(3.5 + o, 5.9, 0.11, 13.85, 16 - 0.3 * i))
  stage(3.5, -6.35, 1.2, 0.66, DECK, 12); for (const o of [-0.25, 0.25]) flue(3.5 + o, -6.35, 0.12, 11.95, o < 0 ? 14.5 : 14.9)
  stage(3.75, -4.7, 0.92, 1.25, DECK, 11.2); stage(3.75, -4.7, 0.78, 1.05, 11.2, 13.3); stage(3.75, -4.7, 0.92, 1.25, 13.3, 14.35); stage(3.75, -4.7, 0.7, 0.85, 14.35, 14.55)
  flue(3.75, -4.7, 0.12, 14.5, 15)
  // the rear stack runs down the wall
  extrudeShape(brick, se, bar(3.1, 0, 4.45, Z(SOF)), 0, 0.28)

  // ============================================================ brick relief, the same on all four sides
  if (detail) for (const f of [nw, se, ne, sw]) {
    for (const s of [-4.72, 4.75]) if (!(f === se && s > 0)) extrudeShape(brick, f, archBand(s, Z(7.95), 0.95, 1.12, Z(1.2), 12), 0, 0.14)
    // the stepped field under the gable and its corbels
    line(f, [[-3.2, Z(4.2)], [-3.2, Z(7.95)], [-2.45, Z(8.72)], [2.45, Z(8.72)], [3.2, Z(7.95)], [3.2, Z(4.2)]])
    for (const s of [-1.35, 0, 1.35]) for (const [w, z] of [[0.42, 8.62], [0.28, 8.5], [0.14, 8.38]]) extrudeShape(brick, f, bar(s - w / 2, Z(z) - 0.12, s + w / 2, Z(z)), 0, 0.15)
    // the gable's stepped arch and the triangle over it
    const g: XY[] = [[-2.4, Z(9.5)], [-1.62, Z(11.1)], [-1.16, Z(11.1)], ...arc(0, Z(11.1), 1.16, 180, 0, 10), [1.62, Z(11.1)], [2.4, Z(9.5)]]
    line(f, g.filter((p, i) => !i || Math.hypot(p[0] - g[i - 1][0], p[1] - g[i - 1][1]) > 0.01))
    line(f, [[-0.82, Z(12.85)], [0, Z(14.6)], [0.82, Z(12.85)]], 0.14)
  }
  for (const f of [nw, se, ne, sw]) {
    flatShape(trim, f, [[-0.42, Z(12.95)], [0.42, Z(12.95)], [0, Z(13.85)]], 0.04)
    flatShape(win, f, [[-0.24, Z(13.05)], [0.24, Z(13.05)], [0, Z(13.56)]], 0.06)
  }

  // ============================================================ windows
  for (const s of [-4.72, -1.52, 1.58]) window(nw, s, 0.62, 5.5, 8.15, 'lr')
  window(nw, 4.8, 0.62, 6.45, 8.15, 'l')
  for (const s of [-4.72, -1.52]) window(nw, s, 0.62, 1.8, 3.5, detail ? 'lr' : '')
  window(nw, 0, 0.66, 9.55, 11.5)

  window(sw, -2.62, 0.5, 6.95, 8.3, 'r'); window(sw, 0, 0.86, 5.95, 7.45, 'lr'); window(sw, 4.8, 0.55, 6.45, 8.3, 'r')
  window(sw, -2.6, 0.5, 4.1, 5.3); window(sw, 0, 0.86, 4.1, 5.3, 'lr'); window(sw, 2.62, 0.5, 4.1, 5.3)
  window(sw, 0, 0.62, 9.6, 11.62)
  window(sw, -4.25, 0.55, 1.7, 2.8, 'l'); window(sw, -2.7, 0.55, 1.7, 2.8, 'r'); window(sw, -1.25, 0.55, 1.7, 2.8, 'r'); window(sw, 1.4, 0.55, 1.7, 2.8, 'l')
  window(sw, 4.82, 0.5, 1.45, 3.1, 'r')
  extrudeShape(trim, sw, bar(-0.42, Z(0.95), 0.42, Z(3.1)), 0, 0.05); flatShape(win, sw, bar(-0.26, Z(1.8), 0.26, Z(2.9)), 0.07)

  window(se, -4.83, 0.55, 6.4, 8.25, 'lr'); window(se, -1.57, 0.6, 5.65, 8.2, 'lr'); window(se, 1.52, 0.6, 5.65, 8.2, 'lr')
  window(se, 5.2, 0.62, 3.7, 4.85, 'lr'); window(se, 0, 1.05, 9.5, 11.5)
  extrudeShape(green, se, archShape(5.1, 0.95, Z(0.85), Z(2.35), n), 0, 0.08)

  window(ne, -4.75, 0.6, 5.35, 7.9, 'lr'); window(ne, 0.1, 0.6, 5.5, 7.9, 'r'); window(ne, 4.8, 0.6, 5.5, 7.9, 'lr')
  window(ne, -4.75, 0.6, 1.45, 4.2, 'lr'); window(ne, 0.08, 0.62, 9.6, 11.7)
  window(ne, -2.45, 0.85, 1.05, 2.15)

  // ============================================================ balconies in the front and rear gables
  for (const f of [nw, se]) {
    solid(trim, f, bar(-1, Z(9.1), 1, Z(9.36)), 0, 0.8)
    const rail = (z: number) => solid(trim, f, bar(-1, Z(z) - 0.04, 1, Z(z) + 0.04), 0.72, 0.8)
    rail(9.96); if (detail) rail(9.47)
    for (const s of [-0.96, 0.96]) {
      solid(trim, f, bar(s - 0.06, Z(9.36), s + 0.06, Z(10.1)), 0.7, 0.82)
      solid(trim, f, bar(s - 0.04, Z(9.92), s + 0.04, Z(10)), 0, 0.7)
      if (detail) solid(trim, f, bar(s - 0.04, Z(9.43), s + 0.04, Z(9.51)), 0, 0.7)
    }
    // the pierced rings between the rails, seen from both sides
    const front: Face = { o: onFace(f, 0, 0, 0.77), n: f.n }, back: Face = { o: onFace(f, 0, 0, 0.75), n: [-f.n[0], -f.n[1]] }
    for (const s of [-0.72, -0.36, 0, 0.36, 0.72]) for (const g of [front, back]) ring(trim, g, s, Z(9.71), 0.11, 0.2, 0, detail ? 12 : 6)
  }

  // ============================================================ the porches
  const column = (x: number, y: number, z0: number, z1 = 3.5) => {
    box(trim, x - 0.11, y - 0.11, x + 0.11, y + 0.11, Z(z0), Z(z1))
    if (detail) { box(trim, x - 0.17, y - 0.17, x + 0.17, y + 0.17, Z(z0), Z(z0) + 0.1); box(trim, x - 0.16, y - 0.16, x + 0.16, y + 0.16, Z(z1) - 0.14, Z(z1)) }
  }
  const brace = (a: V3, b: V3) => beam(trim, a, b, 0.05, -0.06, 0.06)
  /** A low brick wall with arched niches, coped in stone. */
  const parapet = (f: Face, s0: number, s1: number, zt: number, count: number) => {
    solid(brick, f, bar(s0, 0, s1, Z(zt)), -0.3, 0)
    solid(stone, f, bar(s0, Z(zt), s1, Z(zt) + 0.07), -0.34, 0.04)
    for (let i = 0; i < count; i++) {
      const s = s0 + (s1 - s0) * (i + 0.5) / count, back: Face = { o: onFace(f, 0, 0, -0.3), n: [-f.n[0], -f.n[1]] }
      if (detail) extrudeShape(brick, f, archBand(s, Z(zt) - 0.36, 0.13, 0.21, Z(zt) - 0.36, 6), 0, 0.03)
      flatShape(shingle, f, archShape(s, 0.26, Z(0.85), Z(zt) - 0.36, detail ? 6 : 3), 0.02)
      if (detail) flatShape(shingle, back, archShape(-s, 0.26, Z(0.95), Z(zt) - 0.36, 6), 0.02)
    }
  }
  const dentils = (f: Face, s0: number, s1: number) => {
    solid(trim, f, bar(s0, Z(3.4), s1, Z(3.52)), -0.25, -0.05)
    if (!detail) return
    const m = Math.round((s1 - s0) / 0.42)
    for (let i = 0; i < m; i++) solid(trim, f, bar(s0 + (i + 0.25) * (s1 - s0) / m, Z(3.38), s0 + (i + 0.75) * (s1 - s0) / m, Z(3.62)), -0.05, 0.08)
  }
  const Y0 = -3.4, Y1 = 8.5
  // both side porches: floor, piers under pairs of posts, arcaded wall, braces
  for (const sd of [1, -1]) {
    const f: Face = { o: [sd * 10.62, 0, 0], n: [sd, 0] }, S = (y: number) => sd * y
    const xs = (a: number, b: number): [number, number] => [Math.min(sd * a, sd * b), Math.max(sd * a, sd * b)]
    const [a0, a1] = xs(H, 10.5); box(stone, a0, Y0, a1, Y1, 0, Z(0.9))
    const posts = sd > 0 ? [[-3.17, -2.6], [0.6, 1.2], [4.4, 5.0], [8.1]] : [[-3.23, -2.65], [0.55, 1.13], [4.33, 4.92], [8.1, 8.65]]
    for (const [i, ps] of posts.entries()) {
      const p0 = ps[0] - 0.28, p1 = ps[ps.length - 1] + 0.28, [b0, b1] = xs(10.15, 10.72)
      box(brick, b0, p0, b1, p1, 0, Z(1.95)); box(stone, b0 - 0.03, p0 - 0.03, b1 + 0.03, p1 + 0.03, Z(1.95), Z(2.02))
      for (const y of ps) column(sd * 10.42, y, 2.02)
      if (ps.length > 1) box(trim, sd * 10.42 - 0.05, ps[0], sd * 10.42 + 0.05, ps[1], Z(2.72), Z(2.83))
      if (i) brace([sd * 10.42, ps[0], Z(2.72)], [sd * 10.42, ps[0] - 0.85, Z(3.45)])
      if (i < 3) brace([sd * 10.42, ps[ps.length - 1], Z(2.72)], [sd * 10.42, ps[ps.length - 1] + 0.85, Z(3.45)])
    }
    for (let i = 0; i < 3; i++) {
      const y0 = posts[i][posts[i].length - 1] + 0.28, y1 = posts[i + 1][0] - 0.28
      parapet(f, Math.min(S(y0), S(y1)), Math.max(S(y0), S(y1)), 1.66, 5)
    }
    const e: Face = { o: [sd * 10.8, 0, 0], n: [sd, 0] }
    dentils(e, Math.min(S(Y0 - 0.1), S(sd > 0 ? Y1 : 9.15)), Math.max(S(Y0 - 0.1), S(sd > 0 ? Y1 : 9.15)))
  }
  // north-east: a shed roof, boarded at its end
  prismY(trim, Y0, Y1, [[H, Z(3.5)], [10.78, Z(3.5)], [10.78, Z(3.78)], [H, Z(5.38)]])
  prismY(shingle, Y0 - 0.12, Y1, [[H, Z(5.48)], [10.95, Z(3.86)], [10.95, Z(3.76)], [H, Z(5.36)]])
  // south-west: a flat roof that turns the corner to the front
  box(trim, -10.98, Y0 - 0.1, -H, 9.2, Z(3.52), Z(3.82)); box(trim, -H, H, -3.6, 9.2, Z(3.52), Z(3.82))
  dentils({ o: [0, 9.02, 0], n: [0, 1] }, 3.8, 10.9)

  // the glazed lobbies on the north-east porch
  for (const [a, b] of [[-0.85, 0.98], [3.78, 5.85]]) {
    box(trim, H, a, H + 1.05, b, Z(0.9), Z(3.2)); box(trim, H, a - 0.1, H + 1.17, b + 0.1, Z(3.2), Z(3.42))
    const f: Face = { o: [H + 1.05, 0, 0], n: [1, 0] }
    for (const [u, v] of [[0.08, 0.3], [0.36, 0.64], [0.7, 0.92]]) flatShape(win, f, bar(a + u * (b - a), Z(1.5), a + v * (b - a), Z(3)), 0.03)
  }

  // the front terrace, its arcaded wall and square pier
  box(stone, -7.4, H, 5.6, 8.8, 0, Z(1.15))
  const front: Face = { o: [0, 8.95, 0], n: [0, 1] }
  parapet(front, -5.4, -3.9, 1.72, 3); parapet(front, -3.1, 0, 1.72, 5); parapet(front, 4.0, 6.55, 1.72, 4)
  box(brick, 3.07, 8.5, 3.93, 9.25, 0, Z(3.35)); box(brick, 2.97, 8.4, 4.03, 9.35, Z(3.35), Z(3.52)); box(brick, 3.07, 8.5, 3.93, 9.25, Z(3.52), Z(4.35)); box(stone, 3, 8.43, 4, 9.32, Z(4.35), Z(4.5))
  if (detail) flatShape(shingle, front, arc(-3.5, Z(3.95), 0.16, 0, 330, 11), 0.32)
  box(brick, -7.3, 8.6, -6.5, 9.1, 0, Z(1.95)); for (const x of [-6.7, -7.15]) column(x, 8.85, 1.95)
  brace([-6.7, 8.85, Z(2.72)], [-5.9, 8.85, Z(3.45)])
  // steps up to the south-west porch, and the stepped corner pier
  for (const [i, y] of [9.9, 9.55, 9.2].entries()) box(stone, -10.4, 8.4, -7.4, y, 0, Z(0.6 + 0.13 * i))
  for (const [h, z0, z1] of [[0.52, 0.2, 1.1], [0.44, 1.1, 2.5], [0.54, 2.5, 2.8], [0.4, 2.8, 3.05], [0.24, 3.05, 3.3]]) box(brick, -10.9 - h, 9.55 - h, -10.9 + h, 9.55 + h, Z(z0), Z(z1))

  // the gabled entrance porch
  {
    const c = -1.83, w = 1.78, ye = 10.75, slope = 1.42 / 1.95
    box(stone, c - w, 8.5, c + w, ye - 0.2, 0, Z(1.15))
    for (const x of [c - w, c + w]) {
      box(brick, x - 0.3, ye - 0.45, x + 0.3, ye + 0.15, 0, Z(2.15)); box(stone, x - 0.33, ye - 0.48, x + 0.33, ye + 0.18, Z(2.15), Z(2.22))
      box(brick, x - 0.28, 8.65, x + 0.28, 9.2, 0, Z(1.95))
      column(x, ye - 0.15, 2.22); column(x, 8.92, 1.95)
      const q = x < c ? 1 : -1
      brace([x, ye - 0.15, Z(2.75)], [x + q * 0.75, ye - 0.15, Z(3.45)]); brace([x, ye - 0.15, Z(2.75)], [x, ye - 0.9, Z(3.45)])
      if (detail) brace([x, 8.92, Z(2.75)], [x, 9.65, Z(3.45)])
      box(brick, x - 0.15, 9.2, x + 0.15, ye - 0.45, 0, Z(1.72))
    }
    box(brick, c - w + 0.3, ye - 0.3, c + w - 0.3, ye, 0, Z(1.55))
    // the crossed timber rail over that wall
    const rail = (z: number) => box(trim, c - w + 0.3, ye - 0.19, c + w - 0.3, ye - 0.11, Z(z) - 0.04, Z(z) + 0.04)
    rail(1.62); rail(2.18)
    for (let i = 0; i < 3; i++) {
      const a = c - w + 0.3 + i * (2 * w - 0.6) / 3, b = a + (2 * w - 0.6) / 3
      beam(trim, [a, ye - 0.15, Z(1.62)], [b, ye - 0.15, Z(2.18)], 0.03, -0.04, 0.04); beam(trim, [a, ye - 0.15, Z(2.18)], [b, ye - 0.15, Z(1.62)], 0.03, -0.04, 0.04)
    }
    prismY(trim, H, ye + 0.05, [[c - 1.95, Z(3.5)], [c + 1.95, Z(3.5)], [c + 1.95, Z(3.82)], [c, Z(5.24)], [c - 1.95, Z(3.82)]])
    prismY(shingle, H, ye + 0.35, [[c - 2.12, Z(3.8)], [c, Z(3.8 + 2.12 * slope)], [c + 2.12, Z(3.8)], [c + 2.12, Z(3.69)], [c, Z(3.69 + 2.12 * slope)], [c - 2.12, Z(3.69)]])
    const g: Face = { o: [0, ye + 0.05, 0], n: [0, 1] }
    for (const q of [-1, 1]) solid(trim, g, [[-c, Z(5.24)], [-c + q * 2.1, Z(3.7)], [-c + q * 2.1, Z(3.5)], [-c, Z(5.04)]], 0, 0.3)
    // the hanging sign
    solid(trim, g, bar(-c - 0.62, Z(3.3), -c + 0.62, Z(4.1)), 0.32, 0.42)
    if (detail) flatShape(green, g, bar(-c - 0.55, Z(3.37), -c + 0.55, Z(4.03)), 0.435)
    if (detail) flatShape(trim, g, bar(-c - 0.5, Z(3.42), -c + 0.5, Z(3.98)), 0.45)
    // the arched door screen behind
    flatShape(trim, nw, archShape(1.6, 2.7, Z(1.15), Z(2.1), n), 0.04)
    for (const [a, b] of [[-1.15, -0.62], [-0.4, 0.4], [0.62, 1.15]]) flatShape(win, nw, bar(1.6 + a, Z(1.9), 1.6 + b, Z(2.8)), 0.06)
  }

  // ============================================================ the castle gateway
  {
    const x0 = 5.55, x1 = 10.5, cx = 8.3, r = 1.22, zs = 2.27, y0 = 8.5, y1 = 8.95
    const f: Face = { o: [0, y0, 0], n: [0, 1] }, g: Face = { o: [0, y1, 0], n: [0, 1] }, m = detail ? 12 : 8
    solid(brick, f, [[-x1, 0], [-cx - r, 0], ...arc(-cx, Z(zs), r, 180, 0, m), [-cx + r, 0], [-x0, 0], [-x0, Z(5.2)], [-x1, Z(5.2)]], 0, y1 - y0)
    extrudeShape(stone, g, [...arc(-cx, Z(zs), r, 180, 0, m), ...arc(-cx, Z(zs), r + 0.34, 0, 180, m)], 0, 0.07)
    for (const [a, b] of [[-x1, -cx - r], [-cx + r, -x0]]) extrudeShape(stone, g, bar(a, Z(zs) - 0.32, b, Z(zs)), 0, 0.05)
    extrudeShape(stone, g, bar(-x1 + 0.35, Z(4.82), -x0 - 0.35, Z(5.1)), 0, 0.06)
    for (const s of [-9.5, -8.7, -7.9, -7.1]) flatShape(shingle, g, arc(s, Z(4.5), 0.12, 0, 324, 9), 0.02)
    for (let i = 0; i < 5; i++) { const x = 6.55 + i * 0.72; box(i % 2 ? stone : brick, x, y0, x + 0.42, y1, Z(5.2), Z(5.52)) }
    for (const x of [x0 + 0.1, x1 - 0.15]) {
      const t = (h: number, a: number, b: number, p = brick) => box(p, x - h, (y0 + y1) / 2 - h, x + h, (y0 + y1) / 2 + h, Z(a), Z(b))
      t(0.33, 3.72, 3.88); t(0.42, 3.88, 5.35); t(0.46, 5.35, 5.47, stone); t(0.32, 5.47, 5.8); t(0.25, 5.8, 6.05, stone)
      for (const fc of [{ o: [x, (y0 + y1) / 2 + 0.42, 0], n: [0, 1] }, { o: [x + 0.42, (y0 + y1) / 2, 0], n: [1, 0] }] as Face[]) flatShape(shingle, fc, bar(-0.12, Z(4.3), 0.12, Z(5)), 0.02)
    }
    // its short return to the house, with a second arch
    const q: Face = { o: [x0 + 0.35, 0, 0], n: [-1, 0] }
    solid(brick, q, [[-y0, 0], [-8.35, 0], ...arc(-7.6, Z(2.5), 0.75, 180, 0, m), [-6.85, 0], [-H, 0], [-H, Z(5.2)], [-y0, Z(5.2)]], 0, 0.35)
    for (const y of [7.0, 7.75]) box(stone, x0, y, x0 + 0.35, y + 0.4, Z(5.2), Z(5.5))
    for (const [i, y] of [10.15, 9.8, 9.45].entries()) box(brick, cx - 1.25, y1 - 0.1, cx + 1.25, y, 0, Z(0.6 + 0.15 * i))
  }

  // ============================================================ the rear: kitchen, white shed, canopy
  {
    const a = -6.5, b = 0.5, c = -2.95, y = -10.35
    prismY(brick, y, -H, [[a, 0], [b, 0], [b, Z(4.5)], [c, Z(4.9)], [a, Z(4.5)]])
    prismY(trim, y - 0.15, -H, [[a - 0.2, Z(4.4)], [b + 0.2, Z(4.4)], [b + 0.2, Z(4.56)], [c, Z(4.97)], [a - 0.2, Z(4.56)]])
    prismY(shingle, y - 0.12, -H, [[a - 0.17, Z(4.57)], [c, Z(4.97)], [c, Z(5.04)], [a - 0.17, Z(4.64)]])
    prismY(stone, y - 0.12, -H, [[b + 0.17, Z(4.57)], [c, Z(4.97)], [c, Z(5.04)], [b + 0.17, Z(4.64)]])
    const fw: Face = { o: [a, 0, 0], n: [-1, 0] }, fe: Face = { o: [b, 0, 0], n: [1, 0] }, fr: Face = { o: [0, y, 0], n: [0, -1] }
    const pair = (f: Face, s: number) => {
      extrudeShape(trim, f, bar(s - 0.88, Z(1.88), s + 0.88, Z(3.72)), 0, 0.08)
      for (const k of [-0.42, 0.42]) { flatShape(win, f, bar(s + k - 0.33, Z(2), s + k + 0.33, Z(3.6)), 0.1); if (detail) flatShape(trim, f, bar(s + k - 0.33, Z(2.77), s + k + 0.33, Z(2.83)), 0.12) }
    }
    pair(fw, 8.52); pair(fe, -8.52); pair(fr, -1.1)
    const cy = -9.95; box(brick, -3.95, cy - 0.3, -3.3, cy + 0.3, Z(4.7), Z(5.75)); flue(-3.62, cy, 0.14, 5.7, 6.1)
    // the shed of panelled doors
    const s0 = -6.45, s1 = -3.45, yb = -13.45, sm = (s0 + s1) / 2
    prismY(trim, yb, y, [[s0, 0], [s1, 0], [s1, Z(3.9)], [sm, Z(4.2)], [s0, Z(3.9)]])
    prismY(shingle, yb - 0.12, y, [[s0 - 0.12, Z(3.9)], [sm, Z(4.22)], [s1 + 0.12, Z(3.9)], [s1 + 0.12, Z(3.99)], [sm, Z(4.31)], [s0 - 0.12, Z(3.99)]])
    const hw: Face = { o: [s0, 0, 0], n: [-1, 0] }, hr: Face = { o: [0, yb, 0], n: [0, -1] }, he: Face = { o: [s1, 0, 0], n: [1, 0] }
    for (const [f, s] of [[hw, 11.9], [hr, sm], [he, -11.9]] as [Face, number][]) {
      flatShape(win, f, bar(s - 0.32, Z(2.05), s + 0.32, Z(3.25)), 0.05)
      if (detail) for (const k of [-1, 1]) { extrudeShape(trim, f, bar(s + k * 0.9 - 0.38, Z(1.15), s + k * 0.9 + 0.38, Z(3.45)), 0, 0.05) }
      if (detail) extrudeShape(trim, f, bar(s - 0.42, Z(1.95), s + 0.42, Z(2.04)), 0, 0.08)
    }
    // the canopy over the back door
    prismX(trim, b, 4.6, [[-H, Z(3.45)], [-H, Z(3.6)], [-9.15, Z(3.3)], [-9.15, Z(3.15)]])
    for (const x of [2.5, 4.5]) box(trim, x - 0.05, -9.1, x + 0.05, -9, 0, Z(3.2))
  }

  const parts = [
    { part: brick, material: finish('folly-brick', 0xc3946f) },
    { part: shingle, material: finish('brown-shingle', 0x6e605a) },
    { part: trim, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
    { part: green, material: finish('shutter-green', 0x4f7d5c) },
    { part: stone, material: finish('granite', 0xbcb6ac) },
  ]
  // from the house's centre to the outline's centroid (stored as x, up, -y)
  for (const { part } of parts) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] += DX; part.pos[i + 2] -= DY }
  return parts
}

if (import.meta.main) await writePair('wsnc-korners-folly', "Körner's Folly", build, { bearing: -42.8, height: Z(16.45), replaces: ['way/487838751'] })
