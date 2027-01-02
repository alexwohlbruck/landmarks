/**
 * Kyiv TV Tower (Київська телевежа), Dorohozhytska 10: an all-welded tower of
 * steel tubes, 385 m, built 1968-73. Four splayed latticed legs carry an
 * eight-sided lattice round a 4 m lift shaft; two equipment storeys at about
 * 80 and 200 m; a slimmer lattice; a red and white mast.
 * bun generators/kyiv-tv-tower.ts
 *
 * FRAME: x east, y north, z up, turned by the placement's bearing 2.4 so that
 * the legs point to 45, 135, 225 and 315 degrees. Origin: the shaft's axis.
 * LIFT: the tower's own ground lies 1.75 m above y = 0, because the map's
 * ground falls about 3 m from the east to the west feet; piers and shaft run
 * down to 0. All heights below are above the tower's own ground.
 *
 * SOURCES
 * - OSM way 983918616 and its parts (ODbL): the plan of the legs (feet 49.3 m
 *   from the axis), number and order of the platforms. Its heights are round
 *   guesses (every 35 m) and its lattice is drawn too wide; neither is used.
 * - Published: 385 m, lift shaft 4 m across, base on four legs, storeys at 80
 *   and 200 m, hit by missiles on 1 March 2022, closed 2022-25, renovated from
 *   October 2024 (https://en.wikipedia.org/wiki/Kyiv_TV_Tower,
 *   https://uk.wikipedia.org/wiki/Київська_телевежа); UAH 181 m contract of 29
 *   May 2025 for lifts, windows and doors
 *   (https://www.pravda.com.ua/eng/news/2025/06/03/7515367/).
 * - Photos (https://commons.wikimedia.org/wiki/File:... unless noted):
 *   [A] "Kyiv TV tower.jpg", Xsandriel, CC BY-SA 4.0, 13 July 2025, GPS 241 m
 *       south-west of the axis: TODAY'S STATE and colours, legs, platforms
 *   [B] "The architecture of Kyiv. Ukraine: TV tower. Aerial view",
 *       EU-Ukraine cooperation, CC BY-SA 2.0, posted 27 May 2025,
 *       https://www.flickr.com/photos/149400054@N04/54548669790: from the air
 *   [C] "Київська телевежа 14.jpg", Сарапулов, CC BY-SA 4.0, 2016: from far
 *       off and almost without perspective; most heights are measured here
 *   [D] "Київська телевежа 05.JPG", Сарапулов, CC BY-SA 3.0, 2010: mast, bands
 *   [E] "Київська телевежа 0001.JPG" (CC BY-SA 4.0) and "Київська телевежа,
 *       Дорогожицька вул..jpg" (CC BY-SA 3.0), Kiyanka, 2013: legs, nodes
 *   [F] "Київська телевежа на Сирці. Знято знизу, зблизька.jpg", JuneHut,
 *       CC BY-SA 4.0, 2016: from below
 *   [G] "2. Київська телевежа.JPG", Folkerman, CC BY-SA 4.0, 2014
 *   Night: [H] "Башня / Tower", spoilt.exile, CC BY-SA 2.0,
 *       https://www.flickr.com/photos/96301483@N05/51664363751: red warning
 *       lights on the platforms; [I] "Kyiv tv tower night, Ukraine", CC0,
 *       https://www.rawpixel.com/image/6918386: the whole lattice floodlit.
 *
 * MEASURED (photos C, D, G, scaled by the 385 m tip): platform and band heights
 * (within about 2 m), pods 29.8 and 27.8 m across, lattice 21.8 m across
 * corners. ESTIMATED: tube sizes (the real ones read 0.35 to 0.9 m; drawn up to
 * half as thick again here, twice in the low model), railings, the piers (one
 * is seen, small, in B), the roofs' equipment, rods on the mast at half their
 * number. The north and east sides are only seen in B, E and G, whose exact
 * directions are not known; the lattice is regular and is repeated there.
 *
 * The round podium at the shaft's foot (OSM way/100738748) is seen from above
 * in B; its height, 4.5 m, is a guess and its walls are plain. In the low model
 * its dark roof is shaft grey, for want of a seventh colour.
 *
 * NOT MODELLED: the covered bridge from the podium to the station building, a
 * separate building; the burnt-out bay of the upper pod (B) and the boarded windows
 * of the lower one (A), as damage under repair; the dishes of other years.
 * NIGHT: H shows light in the upper storey only, so the lower one's panes are
 * dark `glass` (plain shaft grey in the low model, which has no colour to
 * spare). The red lights stand where H has them, four to a ring. The
 * floodlighting of I is from before the war and may be off now.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'

const LIFT = 1.75, TAU = Math.PI * 2, rad = (d: number) => d * Math.PI / 180
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const pol = (r: number, deg: number, z: number): V3 => [r * Math.cos(rad(deg)), r * Math.sin(rad(deg)), z]
const mix = (a: V3, b: V3, t: number): V3 => add(a, [b[0] - a[0], b[1] - a[1], b[2] - a[2]], t)

/** A straight tube with smooth sides; `caps` closes its ends. */
function tube(p: Part, a: V3, b: V3, r0: number, seg: number, r1 = r0, caps = false) {
  const ax = unit(add(b, a, -1)), u = unit(crs(ax, Math.abs(ax[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), v = crs(ax, u)
  const N = (i: number): V3 => { const t = (i + 0.5) / seg * TAU; return [0, 1, 2].map(k => u[k] * Math.cos(t) + v[k] * Math.sin(t)) as V3 }
  for (let i = 0; i < seg; i++) {
    const m = N(i), n = N(i + 1), q = [add(a, m, r0), add(a, n, r0), add(b, n, r1), add(b, m, r1)]
    p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [m, n, n])
    p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [m, n, m])
    if (caps && i > 0 && i < seg - 1) {
      const e = [-ax[0], -ax[1], -ax[2]] as V3
      p.tri(add(a, N(0), r0), q[1], q[0], undefined, undefined, undefined, [e, e, e])
      p.tri(add(b, N(0), r1), q[3], q[2], undefined, undefined, undefined, [ax, ax, ax])
    }
  }
}
const ring = (n: number, r: number, z: number, turn: number) => Array.from({ length: n }, (_, i) => pol(r, turn + i * 360 / n, z))
/** A closed slab on n corners, its rim from r0 (below) to r1 (above), with a hole `inner` wide or none. */
function disc(p: Part, n: number, r0: number, r1: number, z0: number, z1: number, turn: number, inner = 0) {
  const a = ring(n, r0, z0, turn), b = ring(n, r1, z1, turn)
  p.loft([a, b])
  if (!inner) { p.cap(b, true); p.cap(a, false); return }
  const c = ring(n, inner, z0, turn), d = ring(n, inner, z1, turn)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    p.quad(c[j], c[i], d[i], d[j]); p.quad(b[i], b[j], d[j], d[i]); p.quad(a[j], a[i], c[i], c[j])
  }
}
/** A closed box: centre of its foot, half sizes along `t` and across it, height. */
function box(p: Part, c: V3, deg: number, hx: number, hy: number, h: number) {
  const t: V3 = pol(1, deg, 0), n: V3 = pol(1, deg + 90, 0), at = (i: number, j: number, z: number) => add(add(add(c, t, i * hx), n, j * hy), [0, 0, 1], z)
  const a = [at(-1, -1, 0), at(1, -1, 0), at(1, 1, 0), at(-1, 1, 0)], b = a.map(q => add(q, [0, 0, 1], h))
  p.loft([a, b]); p.cap(b, true); p.cap(a, false)
}

// ---- Heights and radii ------------------------------------------------------
const R = 10.9, RU = 6.5, RING = 41.4, HEAD = 74.2, TIP = 385
const CORNER = (i: number) => 22.5 + i * 45 // the lattice's corners; a leg stands on each face that looks to a diagonal
const P1 = { z0: 76.6, z1: 82.9, r: 14.9 }, P2 = { z0: 199, z1: 210, r0: 12.6, r1: 13.9 }
// walkways round the lattice: [top, corner radius]
const WALKS: [number, number][] = [[RING, 12.7], [87.4, 12.5], [125, 12.7], [131, 12.7], [166.4, 12.5], [187.2, 12.3], [192, 12.9], [196, 13.3]]
// mast: radius at a height, red bands, round platforms [height, radius]
const MAST: [number, number][] = [[247.5, 2.2], [284, 1.95], [317, 1.55], [343, 1.1], [360, 0.8], [378, 0.5], [TIP - 0.4, 0.16]]
const mastR = (z: number) => { for (let i = 1; i < MAST.length; i++) if (z <= MAST[i][0]) { const [a, r] = MAST[i - 1], [b, s] = MAST[i]; return r + (s - r) * (z - a) / (b - a) } return 0.16 }
const RED: [number, number][] = [[254, 263], [272, 283], [289.5, 298.5], [306, 316.5], [323.5, 331.5], [343, 349.5], [368, 371]]
const DISCS: [number, number][] = [[284, 4.2], [317, 3.6], [343, 3.1], [360, 2.8], [378, 1.7]]

function build(fine: boolean) {
  const steel = new Part(), shaft = new Part(), rose = new Part(), red = new Part(), pane = new Part(), dark = fine ? new Part() : shaft, tar = fine ? new Part() : shaft, base = shaft, lamp = new Part()
  const S = fine ? 6 : 4, k = fine ? 1 : 1.55
  const T = { corner: 0.42 * k, chord: 0.47 * k, bar: 0.24 * k, thin: 0.2 * k }
  const Z = (p: V3): V3 => [p[0], p[1], p[2] + LIFT]
  const bar = (p: Part, a: V3, b: V3, r: number, seg = fine || r > 0.5 ? S : 3, caps = false) => tube(p, Z(a), Z(b), r, seg, r, caps)
  const slab = (p: Part, n: number, r0: number, r1: number, z0: number, z1: number, turn: number, inner = 0) => disc(p, n, r0, r1, z0 + LIFT, z1 + LIFT, turn, inner)

  // ---- Shaft, and the collar under the first walkway ------------------------
  const sides = fine ? 20 : 10
  tube(shaft, [0, 0, 0], [0, 0, 248 + LIFT], 2, sides)
  slab(red, fine ? 16 : 8, 3.7, 3.7, RING - 1.6, RING - 0.6, 0)
  if (fine) for (let z = 10; z < 246; z += 7.2) if (Math.abs(z - RING + 1) > 2.5 && !(z > 73 && z < 84) && !(z > 198 && z < 211)) slab(shaft, 20, 2.18, 2.18, z, z + 0.35, 9)

  // ---- The round podium at the shaft's foot, a parapet round a sunk dark roof --
  {
    const n = fine ? 28 : 14, H = 4.5 + LIFT, a = ring(n, 17.9, 0, 0), b = ring(n, 17.9, H, 0), c = ring(n, 17.4, H, 0), d = ring(n, 17.4, H - 0.7, 0)
    shaft.loft([a, b]); tar.cap(d, true)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; shaft.quad(b[i], b[j], c[j], c[i]); shaft.quad(c[i], c[j], d[j], d[i]) }
  }

  // ---- The eight-sided lattice ----------------------------------------------
  /** Corner tubes, and per face a bar at each level and one diagonal per panel; the diagonals meet in a V at every other corner. */
  const lattice = (r: number, levels: number[], corner: number, thin: number, low: number) => {
    for (let i = 0; i < 8; i++) {
      bar(steel, pol(r, CORNER(i), levels[0] - (fine ? 0.7 : 0.3)), pol(r, CORNER(i), levels[levels.length - 1]), corner, undefined, fine)
      const a = CORNER(i), b = CORNER(i + 1), down = i % 2 === low ? a : b, up = down === a ? b : a
      levels.forEach((z, l) => {
        bar(steel, pol(r, a, z), pol(r, b, z), thin)
        if (l) bar(steel, pol(r, down, levels[l - 1]), pol(r, up, z), thin)
      })
    }
  }
  const upTo = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n)
  const f = (n: number) => fine ? n : Math.ceil(n / 2)
  const LEGZ = upTo(RING - 0.5, HEAD, f(4)) // the legs are tied to the lattice at these levels
  lattice(R, LEGZ, T.corner * 1.1, T.bar, 0)
  const body = [...upTo(82.5, 124.5, f(6)), ...upTo(124.5, 165.9, f(6)).slice(1), ...upTo(165.9, 198.9, f(5)).slice(1)]
  lattice(R, body, T.corner, T.bar, 0)
  lattice(RU, upTo(209.4, 246.6, f(6)), T.corner * 0.85, T.thin, 0)
  // ties from the shaft to the corners
  for (const z of fine ? [LEGZ[2], LEGZ[3], ...body.filter((_, i) => i % 2 === 0 && i)] : [RING - 1.1, 124.5, 165.9])
    for (let i = 0; i < 8; i++) if (fine || i % 2) bar(steel, pol(1.7, CORNER(i), z), pol(R, CORNER(i), z), T.thin, 4)
  if (fine) {
    for (let i = 0; i < 8; i++) {
      bar(steel, pol(3.4, CORNER(i), RING - 1.1), pol(R, CORNER(i), RING - 1.1), T.bar, 4, true)
      box(steel, Z(pol(R - 0.95, CORNER(i), 65.6)), CORNER(i), 0.95, 0.35, HEAD - 65.6) // the deep plates under the lower storey
      // struts up to the upper storey
      for (const s of [-1, 1]) bar(steel, pol(R, CORNER(i), 192), pol(P2.r0 - 0.7, CORNER(i) + s * 13, 199.2), 0.22, 5)
    }
  }

  // ---- The four legs ---------------------------------------------------------
  const FOOT = 1.0
  for (let q = 0; q < 4; q++) {
    const dir = 45 + q * 90, t = pol(1, dir + 90, 0)
    const outer = (s: number, z: number) => mix(pol(R, dir + s * 22.5, HEAD), add(pol(46.8, dir, FOOT), t, s * 1.7), (HEAD - z) / (HEAD - FOOT))
    const inner = (s: number, z: number) => z >= LEGZ[0] - 0.01 ? pol(R, dir + s * 22.5, z) : mix(pol(R, dir + s * 22.5, LEGZ[0]), add(pol(43.4, dir, FOOT), t, s * 1.7), (LEGZ[0] - z) / (LEGZ[0] - FOOT))
    const nodes = [...(fine ? [5, 14, 23.5, 32.5] : [12, 27]), ...LEGZ.slice(0, -1)]
    for (const s of [-1, 1]) {
      bar(steel, outer(s, HEAD), outer(s, FOOT - 2), T.chord); bar(steel, inner(s, LEGZ[0]), inner(s, FOOT - 2), T.chord)
      nodes.forEach((z, i) => {
        bar(steel, outer(s, z), inner(s, z), T.thin)
        if (i) bar(steel, outer(s, z), inner(s, nodes[i - 1]), T.thin)
      })
      if (fine) bar(steel, outer(s, LEGZ[LEGZ.length - 2] + 4), inner(s, LEGZ[LEGZ.length - 2]), T.thin)
    }
    nodes.forEach((z, i) => {
      bar(steel, outer(-1, z), outer(1, z), T.thin)
      if (z < LEGZ[0] - 0.01) bar(steel, inner(-1, z), inner(1, z), T.thin)
      if (!i) return
      const s = i % 2 ? 1 : -1
      bar(steel, outer(s, nodes[i - 1]), outer(-s, z), T.thin)
      if (z <= LEGZ[0] + 0.01) bar(steel, inner(s, nodes[i - 1]), inner(-s, z), T.thin)
    })
    if (fine) bar(steel, outer(1, nodes[nodes.length - 1]), outer(-1, HEAD), T.thin)
    box(base, pol(45.1, dir, 0), dir, 3.5, 3, LIFT + 1.1)
  }

  // ---- Walkways ---------------------------------------------------------------
  /** A handrail on posts along a line of points. */
  const rail = (p: Part, line: V3[], posts: number, h = 1.15) => {
    for (let i = 0; i + 1 < line.length; i++) {
      const a = line[i], b = line[i + 1]
      for (const z of [h * 0.5, h]) bar(p, add(a, [0, 0, 1], z), add(b, [0, 0, 1], z), 0.065, 4, true)
      for (let j = 0; j < posts; j++) { const c = mix(a, b, j / posts); bar(p, c, add(c, [0, 0, 1], h), 0.07, 4, true) }
    }
  }
  const loop = (n: number, r: number, z: number, turn: number) => { const l = ring(n, r, z, turn); return [...l, l[0]] }
  for (const [z, r] of WALKS) {
    if (!fine && z === 192) continue
    slab(red, 8, r, r, z - (fine ? 0.8 : 1.2), z, 22.5, R - 0.75)
    if (fine) rail(red, loop(8, r - 0.12, z, 22.5), 4)
  }
  /** A frame standing out from a walkway on the face looking to `deg`, closed on all sides. */
  const outrigger = (deg: number, z: number, out: number) => {
    const n = pol(1, deg, 0), t = pol(1, deg + 90, 0), r0 = 11, w = 4.7, at = (o: number, s: number): V3 => add(pol(r0 + o, deg, z), t, s)
    const beam = (a: V3, b: V3, hw: number) => { const m = mix(a, b, 0.5), d = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; box(red, Z([m[0], m[1], z - 0.75]), d, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, hw, 0.68) }
    beam(at(out, -w), at(out, w), 0.55)
    for (const s of [-1, 1]) beam(at(0, s * (w - 0.5)), at(out - 0.5, s * (w - 0.5)), 0.5)
    if (!fine) return
    rail(red, [at(0.9, -w), at(out + 0.4, -w), at(out + 0.4, w), at(0.9, w)], 3)
    for (const s of [-1, 1]) bar(red, add(pol(R + 0.1, deg, z - 4.4), t, s * (w - 0.9)), at(out - 0.2, s * (w - 0.9)).map((v, i) => i === 2 ? z - 0.6 : v) as V3, 0.16, 5, true)
    void n
  }
  for (const d of [0, 90, 180, 270]) { outrigger(d, 87.4, 4); outrigger(d, 131, 4.2) }
  for (const d of [135, 315]) outrigger(d, 125, 4)

  // ---- The two equipment storeys ----------------------------------------------
  /** Sixteen walls with a window each: a raised frame, the glass set back in it. */
  const windows = (r0: number, r1: number, z0: number, z1: number, mid: number, w: number, h: number, lights: number, pane: Part) => {
    const c = Math.cos(rad(11.25)), s = (r1 - r0) * c / (z1 - z0)
    for (let i = 0; i < 16; i++) {
      const d = 33.75 + i * 22.5, t = pol(1, d + 90, 0), n = unit([Math.cos(rad(d)), Math.sin(rad(d)), -s]), up = crs(n, t)
      const o = pol((r0 + (mid - z0) * (r1 - r0) / (z1 - z0)) * c, d, mid), at = (x: number, y: number, e: number) => Z(add(add(add(o, t, x), up, y), n, e))
      const block = (p: Part, x0: number, x1: number, y0: number, y1: number, e: number) => {
        const a = [at(x0, y0, -0.05), at(x1, y0, -0.05), at(x1, y1, -0.05), at(x0, y1, -0.05)], b = [at(x0, y0, e), at(x1, y0, e), at(x1, y1, e), at(x0, y1, e)]
        p.loft([a, b]); p.cap(b, true)
      }
      if (!fine) { block(pane, -w / 2, w / 2, -h / 2, h / 2, 0.14); continue }
      pane.quad(at(-w / 2, -h / 2, 0.07), at(w / 2, -h / 2, 0.07), at(w / 2, h / 2, 0.07), at(-w / 2, h / 2, 0.07))
      const g = 0.17
      block(steel, -w / 2 - g, w / 2 + g, h / 2, h / 2 + g, 0.24); block(steel, -w / 2 - g, w / 2 + g, -h / 2 - g, -h / 2, 0.24)
      for (const q of [-1, 1]) { const x = q * (w / 2 + g / 2); block(steel, x - g / 2, x + g / 2, -h / 2, h / 2, 0.24) }
      for (let l = 1; l < lights; l++) { const x = -w / 2 + w * l / lights; block(steel, x - 0.07, x + 0.07, -h / 2, h / 2, 0.18) }
    }
  }
  /** Walls with a parapet round a sunk roof. */
  const storey = (r0: number, r1: number, z0: number, z1: number) => {
    const a = ring(16, r0, z0 + LIFT, 22.5), b = ring(16, r1, z1 + LIFT, 22.5), c = ring(16, r1 - 0.45, z1 + LIFT, 22.5), d = ring(16, r1 - 0.45, z1 - 0.75 + LIFT, 22.5)
    rose.loft([a, b]); red.cap(a, false); base.cap(d, true)
    for (let i = 0; i < 16; i++) { const j = (i + 1) % 16; red.quad(b[i], b[j], c[j], c[i]); red.quad(c[i], c[j], d[j], d[i]) }
  }
  storey(P1.r, P1.r, P1.z0, P1.z1); storey(P2.r0, P2.r1, P2.z0, P2.z1)
  windows(P1.r, P1.r, P1.z0, P1.z1, 80, 2.3, 1.9, 2, dark)
  for (const z of [206.7, 201.9]) windows(P2.r0, P2.r1, P2.z0, P2.z1, z, 3.5, 2, 4, pane)
  // under the lower storey: a recessed drum on a broad gallery
  slab(red, 16, 13.9, 13.9, 75, 76.8, 22.5); slab(red, 8, 15.5, 15.5, HEAD, 75.2, 22.5)
  if (fine) {
    rail(red, loop(8, 15.35, 75.2, 22.5), 5); rail(red, loop(16, P1.r - 0.22, P1.z1 - 0.05, 22.5), 2, 1); rail(red, loop(16, P2.r1 - 0.22, P2.z1 - 0.05, 22.5), 2, 1)
    for (let i = 0; i < 16; i++) { // corner ribs, and aerials on the upper rim
      const a = 22.5 + i * 22.5
      bar(rose, pol(P1.r - 0.02, a, P1.z0 + 0.05), pol(P1.r - 0.02, a, P1.z1 - 0.05), 0.13, 5, true); bar(rose, pol(P2.r0 - 0.02, a, P2.z0 + 0.05), pol(P2.r1 - 0.02, a, P2.z1 - 0.05), 0.13, 5, true)
      bar(steel, pol(P2.r1 - 0.22, a + 11.25, 209.9), pol(P2.r1 + 0.5, a + 11.25, 212.4), 0.09, 4, true)
      if (i % 2) box(steel, Z(pol(P2.r1 + 0.35, a + 11.25, 211.6)), a + 11.25, 0.14, 0.55, 0.9)
      if (i % 2 === 0) { box(base, Z(pol(12.9, a + 11.25, 82.1)), a + 11.25, 0.7, 1.2, 1.3); box(base, Z(pol(9.9, a + 11.25, 209.2)), a + 11.25, 0.8, 1, 1.2) }
    }
  }

  // ---- Top of the lattice and the mast ----------------------------------------
  slab(red, fine ? 16 : 8, 8.2, 8.4, 246.5, 247.6, 22.5)
  const cuts = [247.5, ...RED.flat(), ...MAST.slice(1).map(m => m[0])].sort((a, b) => a - b).filter((z, i, l) => !i || z - l[i - 1] > 0.05)
  for (let i = 0; i + 1 < cuts.length; i++) {
    const a = cuts[i], b = cuts[i + 1], m = (a + b) / 2, e = fine ? 1 : 1.25, last = b > TIP - 1
    tube(RED.some(([p, q]) => m > p && m < q) ? red : steel, [0, 0, a + LIFT], [0, 0, b + LIFT], mastR(a) * e, fine ? 12 : 6, mastR(b) * e)
    if (last) slab(steel, fine ? 12 : 6, mastR(b) * e, 0.02, b, TIP, 15)
  }
  for (const [z, r] of DISCS) slab(red, fine ? 16 : 8, r * 0.82, r, z - (fine ? 0.7 : 1.1), z, 22.5)
  if (fine) {
    rail(red, loop(16, 8.25, 247.6, 22.5), 1)
    for (const [z, r] of DISCS) rail(red, loop(8, r - 0.1, z, 22.5), 1)
    // aerial rods on the mast, four ways, and the four upright frames beside the slim lattice
    for (let z = 250.5; z < 340; z += 3.6) if (!DISCS.some(([d]) => z > d - 1.5 && z < d + 1.9)) for (let j = 0; j < 4; j++) { const r = mastR(z); bar(steel, pol(r - 0.1, 22.5 + j * 90, z), pol(r + 1.3, 22.5 + j * 90, z), 0.08, 4, true) }
    for (let j = 0; j < 4; j++) {
      const d = 22.5 + j * 90, t = pol(1, d + 90, 0), at = (s: number, z: number) => add(pol(8.1, d, z), t, s * 0.55)
      for (const s of [-1, 1]) bar(steel, at(s, 228.5), at(s, 246.8), 0.1, 4, true)
      for (let z = 229; z < 246.5; z += 2.9) { bar(steel, at(-1, z), at(1, z), 0.08, 4); bar(steel, pol(RU, d, z), pol(8.1, d, z), 0.08, 4) }
    }
    // dishes seen in 2025 from the south-west: one on the middle walkway, one over the lower storey, and a bracket with a deck
    const dish = (deg: number, r: number, z: number, to: number) => {
      const c = Z(pol(r, deg, z)), ax = pol(1, to, 0), rim = add(c, ax, 0.75)
      tube(steel, c, rim, 1.35, 16, 1.5); tube(steel, add(c, ax, -0.35), c, 0.5, 16, 1.35)
      for (const [o, q, v] of [[rim, 1.5, 1], [add(c, ax, -0.35), 0.5, -1]] as [V3, number, number][]) {
        const u = pol(1, to + 90, 0), P = (i: number): V3 => { const a = (i + 0.5) / 16 * TAU * v; return add(add(o, u, q * Math.cos(a)), [0, 0, 1], q * Math.sin(a)) }
        for (let i = 1; i < 15; i++) steel.tri(P(0), P(i), P(i + 1))
      }
      bar(steel, pol(r, deg, z - 2.4), pol(r, deg, z), 0.16, 5)
    }
    dish(-112.5, 12.2, 133.3, -125); dish(-158, 12.2, 89.8, -140)
    box(steel, Z(pol(12.9, -67.5, 104)), -67.5, 1.9, 1.3, 0.3); rail(steel, [pol(11.5, -67.5, 104.2), pol(14.7, -67.5, 104.2)], 2)
  }

  // ---- Red warning lights -------------------------------------------------------
  const bead = (p: V3, r: number) => { const q = ring(4, r, 0, 0).map(v => add(v, p)); for (let i = 0; i < 4; i++) { lamp.tri(q[i], q[(i + 1) % 4], add(p, [0, 0, r])); lamp.tri(q[(i + 1) % 4], q[i], add(p, [0, 0, -r])) } }
  const br = fine ? 0.34 : 0.62
  for (const [z, r, n] of [[87.4, 12.4, 4], [131, 12.6, 4], [166.4, 12.4, 4], [247.6, 8.3, 4], ...DISCS.map(([z, r]) => [z, r, fine ? 4 : 2])])
    for (let i = 0; i < n; i++) bead(Z(pol(r - 0.1, 22.5 + i * 360 / n, z + (fine ? 1.3 : 0.45))), br)
  bead([0, 0, TIP + LIFT - 0.2], br * 0.7)

  /** The floodlights stand on the walkways and shine up and in; the tubes stay lit all the way. */
  const lit = (amount: number) => (p: V3, n: V3) => {
    const z = p[2] - LIFT; if (z < 30) return 0.12
    const below = Math.max(...[RING, 87.4, 131, 166.4, 210, 247.6, ...DISCS.map(d => d[0])].filter(w => w <= z + 1), 0)
    return amount * Math.max(0.45, 1 - (z - below) / 60) * (n[2] > 0.8 ? 0.5 : 1)
  }
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: steel, material: { ...finish('steel-white', 0xe9ebea, 0.7), floodlight: lit(0.9) } },
    { part: shaft, material: { ...finish('shaft-grey', 0xbcc6ca, 0.75), floodlight: lit(0.6) } },
    { part: rose, material: { ...finish('faded-red', 0xbd8e8e, 0.85), floodlight: lit(0.45) } },
    { part: red, material: { ...finish('walkway-red', 0xa9636a, 0.8), floodlight: lit(0.8) } },
    { part: pane, material: PALETTE.window },
    ...(fine ? [{ part: dark, material: { ...PALETTE.glass, color: 0x7d8f9c } }] : []),
    ...(fine ? [{ part: tar, material: finish('podium-roof', 0x868e92, 0.9) }] : []),
    { part: lamp, material: finish('neon-warning-red', 0xd8402f, 0.6) },
  ]
  return parts
}

if (import.meta.main) {
  for (const fine of [false, true]) {
    const parts = build(fine), name = 'kyiv-tv-tower', count = () => parts.reduce((s, p) => s + p.part.triangles, 0)
    const shut = closeUp(parts, roomFor(count(), fine ? 38000 : 5150, writeGlb(name, parts).length, fine ? 1425000 : 238000))
    const file = `models/${name}${fine ? '.detail' : ''}.glb`, glb = writeGlb(name, parts, { license: 'CC0-1.0', osm: 'way/983918616' })
    await Bun.write(new URL(`../${file}`, import.meta.url), glb)
    console.log(file, count(), 'triangles', glb.length, 'bytes', shut, 'closing', parts.map(p => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
