/**
 * St. Paul's Episcopal Church, 520 Summit Street, Winston-Salem (1928-29,
 * Ralph Adams Cram with Harold Macklin), with the parish house, classroom
 * wing, hall, chapel and arcade joined to it: procedural, CC0-1.0.
 * bun generators/wsnc-st-pauls-church.ts  (writes the low and detail GLBs)
 *
 * OSM has no outline for this building, only node/11162233579 with its name
 * and address, so `replaces` is empty and the plan is the 2017 lidar's,
 * checked against the state orthophoto. The address, plan and photos agree
 * with the National Register nomination [1].
 *
 * Map frame: x along the nave to the east front, y north, z up, metres.
 * Origin (-80.2577, 36.0993) beside the crossing, bearing -8.5, the nave
 * ridge's direction (0.05 degrees off in the lidar). Elevation 0.
 *
 * Measured: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017), raw
 * points read in this frame. Z() takes lidar metres above 268.12 m and
 * subtracts B = 6.7, the lowest ground at the walls (the hall's west side).
 * Summit Street is 17.1 on that scale, so the hill climbs 10.4 m along the
 * building and the walls on the east run down into it. Nave ridge 30.3,
 * aisles 24.3-24.9, choir ridge 28.4, tower parapet 42.9 and roof 44.9 (27.8 m
 * above Summit Street; published 93 ft, 28.3 m [1]), stair turret 33.3, parish
 * house ridges 22.5 and 23.2, hall 25.2, flat roofs 20.4, chapel 27.6,
 * arcade 21.2.
 * From photos a and b, with cameras fitted to those edges (about 0.2 m):
 * the front's portal, window, buttresses and cross; the aisle's and
 * clerestory's windows; the tower's openings, piers and small windows; every
 * window of the south sides of the parish house and the choir.
 *
 * Photos (evidence):
 *  a https://commons.wikimedia.org/wiki/File:St._Paul%27s_Episcopal_Church_(front).jpg
 *    GGodot4it, CC BY-SA 4.0: the Summit Street front
 *  b https://commons.wikimedia.org/wiki/File:St._Paul%27s_Episcopal_Church_(side).jpg
 *    GGodot4it, CC BY-SA 4.0: from the south-west
 * Plan and roofs: NC OneMap state orthophotos (terms: free and unrestricted use).
 * [1] National Register nomination, L. A. W. Phillips, listed 5 November 2020,
 *    https://files.nc.gov/ncdcr/nr/FY0937.pdf: its text only, for counts,
 *    forms and materials. Its photographs carry no open licence and were not
 *    opened. Look-only: none.
 *
 * From the nomination's description, with sizes estimated because no open
 * photo shows them: the west wall's windows; the north side of the nave
 * (mirrored from the south, as the text says), north transept and choir; the
 * parish house's east bays; every wall of the classroom wing, hall and
 * chapel, their bay counts included; the arcade's bay count.
 * The neon cross on the tower's west side (12 by 7.5 ft, 1937, now blue) is
 * placed as the text says; photo b shows it edge-on.
 * Left out: the retaining walls, garden, bridge walk, fence, glazing bars,
 * carved panels and crockets beyond a few bold ones. The classroom wing's tan
 * brick and the pale flat roofs share the sandstone, and the copper tower
 * roof and the louvres the slate, to stay within six materials.
 * Night: windows, and the neon cross in blue. No photo shows floodlighting.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, flatShape, extrudeShape, arc, ccw, triangulate } from './sea-tacoma-union-station'
import { box, quadO, triO } from './nash-tennessee-state-capitol'
import { prismX, prismY } from './ral-holy-name-of-jesus-cathedral'
import { solid, bar, writePair } from './wsnc-home-moravian-church'

const B = 6.7 // lidar metres (above 268.12) of the model's y = 0
const Z = (l: number) => l - B
const YC = 6.75 // the nave's axis
const TX = -4.75, TY = 6.92 // the tower's centre

const W = (x: number, y = 0): Face => ({ o: [x, y, 0], n: [-1, 0] }) // s runs south
const E = (x: number, y = 0): Face => ({ o: [x, y, 0], n: [1, 0] }) // s runs north
const S = (y: number, x = 0): Face => ({ o: [x, y, 0], n: [0, -1] }) // s runs east
const N = (y: number, x = 0): Face => ({ o: [x, y, 0], n: [0, 1] }) // s runs west

/** The curve of a two-centred pointed arch, left springing to right, by its real rise. */
function ogive(s: number, w: number, zs: number, rise: number, n: number): XY[] {
  const h = w / 2, R = (h * h + rise * rise) / (2 * h), a = Math.atan2(rise, R - h) * 180 / Math.PI
  const right = arc(s + h - R, zs, R, a, 0, n), left = arc(s - h + R, zs, R, 180, 180 - a, n)
  return [...left, ...right.slice(1)]
}
/** A pointed opening: sill z0, springing zs, apex z1. */
const pointed = (s: number, w: number, z0: number, zs: number, z1: number, n: number): XY[] =>
  [[s + w / 2, z0], [s - w / 2, z0], ...ogive(s, w, zs, z1 - zs, n)]
/** The raised band between two concentric pointed openings. */
const pointedBand = (s: number, w0: number, w1: number, z0: number, zs: number, r0: number, r1: number, n: number): XY[] =>
  [[s - w1 / 2, z0], ...ogive(s, w1, zs, r1, n), [s + w1 / 2, z0], [s + w0 / 2, z0], ...ogive(s, w0, zs, r0, n).reverse(), [s - w0 / 2, z0]]
const circle = (s: number, z: number, r: number, n: number): XY[] => arc(s, z, r, 0, 360, n).slice(0, -1)

/** A profile (d out from the face, z) carried along the face from s0 to s1, both ends closed. */
function carry(p: Part, f: Face, s0: number, s1: number, prof: XY[]) {
  const q = ccw(prof), t: XY = [-f.n[1], f.n[0]]
  const at = (s: number, [d, z]: XY): V3 => [f.o[0] + t[0] * s + f.n[0] * d, f.o[1] + t[1] * s + f.n[1] * d, z]
  for (let i = 0; i < q.length; i++) {
    const a = q[i], b = q[(i + 1) % q.length]
    if (a[0] <= 0 && b[0] <= 0) continue // against the wall
    const nd = b[1] - a[1], nz = a[0] - b[0]
    quadO(p, at(s0, a), at(s0, b), at(s1, b), at(s1, a), [f.n[0] * nd, f.n[1] * nd, nz])
  }
  for (const [i, j, k] of triangulate(q)) {
    triO(p, at(s0, q[i]), at(s0, q[j]), at(s0, q[k]), [-t[0], -t[1], 0])
    triO(p, at(s1, q[i]), at(s1, q[j]), at(s1, q[k]), [t[0], t[1], 0])
  }
}

function build(D: boolean) {
  const gran = new Part(), sand = new Part(), slate = new Part(), win = new Part(), wood = new Part(), neon = new Part()
  const n = D ? 6 : 3
  const block = (x0: number, y0: number, x1: number, y1: number, z1: number, top: Part | null = null, z0 = B) => box(gran, x0, y0, x1, y1, Z(z0), Z(z1), top)

  // ------------------------------------------------ parts of a Gothic wall
  /** A stepped buttress: stages of [top, depth], lowest first, with sloped sandstone weatherings. */
  const buttress = (f: Face, s: number, w: number, stages: [number, number][], z0 = B) => {
    const prof: XY[] = [[-0.05, Z(z0)]]
    stages.forEach(([top, d], i) => {
      const next = stages[i + 1]?.[1] ?? 0
      prof.push([d, i ? Z(stages[i - 1][0]) + (stages[i - 1][1] - d) * 1.3 : Z(z0)], [d, Z(top)])
      if (i === stages.length - 1) prof.push([next, Z(top) + d * 1.3], [-0.05, Z(top) + d * 1.3])
    })
    carry(gran, f, s - w / 2, s + w / 2, prof)
    if (D) stages.forEach(([top, d], i) => {
      const nx = stages[i + 1]?.[1] ?? 0, h = (d - nx) * 1.3
      carry(sand, f, s - w / 2 - 0.05, s + w / 2 + 0.05, [[d + 0.07, Z(top) - 0.08], [d + 0.07, Z(top) + 0.06], [nx, Z(top) + h + 0.1], [nx - 0.04, Z(top) + h - 0.05]])
    })
  }
  /** A lancet: sandstone surround and glass. */
  const lancet = (f: Face, s: number, w: number, z0: number, z1: number, rise = w * 0.8, sur = 0.17) => {
    const zs = z1 - rise
    if (D) {
      extrudeShape(sand, f, pointed(s, w + 2 * sur, Z(z0) - sur, Z(zs), Z(z1) + sur * 1.25, n), 0, 0.06)
      flatShape(win, f, pointed(s, w, Z(z0), Z(zs), Z(z1), n), 0.085)
    } else {
      if (w > 0.95) flatShape(sand, f, pointed(s, w + 2 * sur, Z(z0) - sur, Z(zs), Z(z1) + sur * 1.25, n), 0.03)
      flatShape(win, f, pointed(s, w, Z(z0), Z(zs), Z(z1), n), 0.055)
    }
  }
  /** Casements under a flat head, in `lights` with bold mullions. */
  const casement = (f: Face, s: number, w: number, z0: number, z1: number, lights: number, transom = 0) => {
    const a = 0.1, rect = (e: number) => bar(s - w / 2 - e, Z(z0) - e, s + w / 2 + e, Z(z1) + e)
    if (D) extrudeShape(sand, f, rect(a), 0, 0.05)
    flatShape(win, f, rect(0), D ? 0.075 : 0.055)
    if (!D) return
    for (let i = 1; i < lights; i++) { const c = s - w / 2 + (w * i) / lights; flatShape(sand, f, bar(c - 0.05, Z(z0), c + 0.05, Z(z1)), 0.1) }
    if (transom) flatShape(sand, f, bar(s - w / 2, Z(transom) - 0.05, s + w / 2, Z(transom) + 0.05), 0.1)
  }
  /** A round window with a ring of six lobes. */
  const roundel = (f: Face, s: number, z: number, r: number, sur: number, glass: Part = win) => {
    const c = D ? 20 : 12
    if (D) extrudeShape(sand, f, circle(s, Z(z), r + sur, c), 0, 0.07); else flatShape(sand, f, circle(s, Z(z), r + sur, c), 0.03)
    if (!D) { flatShape(glass, f, circle(s, Z(z), r, c), 0.055); return }
    // six lobes round a middle, cut as one outline
    const lobes: XY[] = []
    for (let k = 0; k < 6; k++) lobes.push(...arc(s + Math.cos(k * Math.PI / 3) * r * 0.6, Z(z) + Math.sin(k * Math.PI / 3) * r * 0.6, r * 0.4, k * 60 - 78, k * 60 + 78, 5))
    flatShape(glass, f, lobes, 0.09)
  }
  /** A rose of tracery inside a big window: a pale disc with six glazed lobes. */
  const rose = (f: Face, s: number, z: number, r: number, d: number) => {
    flatShape(sand, f, circle(s, Z(z), r, 18), d)
    const lobes: XY[] = []
    for (let k = 0; k < 6; k++) lobes.push(...arc(s + Math.cos((k + 0.5) * Math.PI / 3) * r * 0.5, Z(z) + Math.sin((k + 0.5) * Math.PI / 3) * r * 0.5, r * 0.34, k * 60 - 48, k * 60 + 108, 5))
    flatShape(win, f, lobes, d + 0.03)
  }
  /** A parapet wall over a polyline of its top, with a sandstone coping. */
  const parapet = (f: Face, top: XY[], zb: number, d0: number, d1: number, lowCope = false, cope = 0.2) => {
    const P = top.map(([s, z]): XY => [s, Z(z)])
    solid(gran, f, [[P[0][0], Z(zb)], ...P, [P[P.length - 1][0], Z(zb)]], d0, d1)
    if (D || lowCope) for (let i = 0; i + 1 < P.length; i++) {
      const a = P[i], b = P[i + 1]
      if (Math.abs(a[0] - b[0]) < 0.02) continue
      solid(sand, f, [[a[0], a[1] - 0.04], [b[0], b[1] - 0.04], [b[0], b[1] + cope], [a[0], a[1] + cope]], d0 - 0.08, d1 + 0.1)
    }
  }
  /** A stepped parapet gable about s = c: [outer half, low], [inner half, shoulder], apex. */
  const stepped = (c: number, h0: number, z0: number, h1: number, z1: number, h2: number, za: number): XY[] =>
    [[c - h0, z0], [c - h1, z0], [c - h1, z1], [c - h2, z1], [c, za], [c + h2, z1], [c + h1, z1], [c + h1, z0], [c + h0, z0]]
  const roofX = (x0: number, x1: number, sec: [number, number][], t = 0.22) =>
    prismX(slate, x0, x1, [...sec.map(([y, z]): XY => [y, Z(z)]), ...[...sec].reverse().map(([y, z]): XY => [y, Z(z) - t])])
  const roofY = (y0: number, y1: number, sec: [number, number][], t = 0.22) =>
    prismY(slate, y0, y1, [...sec.map(([x, z]): XY => [x, Z(z)]), ...[...sec].reverse().map(([x, z]): XY => [x, Z(z) - t])])
  const xz = (f: Face, x: number) => f.n[1] < 0 ? x : -x

  // ============================================================ nave, aisles and east front
  const CS = 2.75, CN = 10.75, AS = -1.95, AN = 15.45 // clerestory and aisle walls
  prismX(gran, -1, 21.6, [[CS, 0], [CN, 0], [CN, Z(28.05)], [YC, Z(30.05)], [CS, Z(28.05)]])
  roofX(-0.6, 21.9, [[CS - 0.3, 28.12], [YC, 30.3], [CN + 0.3, 28.12]])
  for (const f of [S(AS), N(AN)]) {
    const inner = f.n[1] < 0 ? CS : CN, o = f.n[1]
    const y = f.o[1]
    prismX(gran, -0.6, 18, [[y, 0], [inner, 0], [inner, Z(24.7)], [y, Z(24.1)]])
    roofX(-0.5, 18.05, o < 0 ? [[y - 0.25, 24.3], [inner, 24.92]] : [[inner, 24.92], [y + 0.25, 24.3]])
    const cl: Face = o < 0 ? S(CS) : N(CN)
    if (D) for (const [g, z, x0, x1] of [[f, 23.92, -0.3, 18], [cl, 27.8, -0.2, 21.6]] as [Face, number, number, number][]) carry(sand, g, Math.min(xz(g, x0), xz(g, x1)), Math.max(xz(g, x0), xz(g, x1)), [[-0.02, Z(z)], [0.1, Z(z)], [0.2, Z(z) + 0.18], [-0.02, Z(z) + 0.18]])
    // clerestory: five pairs; aisle: three pairs and the round window
    for (let k = 0; k < 5; k++) for (const e of [-0.72, 0.72]) lancet(cl, xz(cl, 19.55 - 4.4 * k + e), 0.62, 25.95, 27.55)
    for (let k = 1; k < 4; k++) for (const e of [-0.72, 0.72]) lancet(f, xz(f, 14.95 - 4.4 * k + e), 0.86, 19.3, 23.05)
    roundel(f, xz(f, 14.8), 22.45, 0.72, 0.26)
    for (const x of [17.45, 12.75, 8.35, 3.95]) buttress(f, xz(f, x), 0.85, [[21.9, 1.05], [23.1, 0.5]])
    // the aisle's east end: a round window over a narrow one
    const e = E(18), ys = o < 0 ? 0.95 : 2 * YC - 0.95
    roundel(e, ys, 22.45, 0.68, 0.26); casement(e, ys, 0.55, 18.5, 19.9, 1, 0)
    // the side door to the vestibule
    const dx = 20.05
    if (D) extrudeShape(sand, cl, pointed(xz(cl, dx), 1.75, Z(17.1), Z(19.3), Z(20.75), n), 0, 0.08)
    flatShape(wood, cl, pointed(xz(cl, dx), 1.25, Z(17.1), Z(19.3), Z(20.4), n), D ? 0.11 : 0.05)
  }

  // the front wall, with the portal cut through its outer skin
  {
    const X = 22.5, f = E(X), front = E(X - 0.75), c = YC
    box(gran, 21, CS, X - 0.75, CN, 0, Z(28.6), null)
    const half = 1.5, sill = 17.65, spr = 20.0, apex = 21.95
    extrudeShape(gran, f, bar(2.5, 0, c - half, Z(29)), -0.75, 0); extrudeShape(gran, f, bar(c + half, 0, 11, Z(29)), -0.75, 0)
    extrudeShape(gran, f, bar(c - half, 0, c + half, Z(sill)), -0.75, 0)
    extrudeShape(gran, f, [...ogive(c, 2 * half, Z(spr), apex - spr, D ? 8 : 4), [c + half, Z(29)], [c - half, Z(29)]], -0.75, 0)
    parapet(f, stepped(c, 4.25, 28.8, 3.2, 29.45, 2.3, 30.6), 28.9, -0.75, 0, true)
    // the portal's orders, the tympanum and the doors
    const ord: [number, number, number][] = D ? [[2.7, 0, -0.2], [2.4, 0, -0.38], [2.1, 0, -0.55]] : [[2.3, 0, -0.4]]
    extrudeShape(sand, f, pointedBand(c, 3.0, 4.4, Z(17.1), Z(spr), 1.95, 2.65, D ? 8 : 4), 0, 0.07)
    let w0 = 3.0
    ord.forEach(([w, , d]) => { extrudeShape(sand, f, pointedBand(c, w, w0, Z(sill), Z(spr), 1.95 * w / 3, 1.95 * w0 / 3, D ? 8 : 4), -0.75, d); w0 = w })
    flatShape(sand, front, pointed(c, w0, Z(sill), Z(spr), Z(spr) + 1.95 * w0 / 3, D ? 8 : 4), 0.05)
    extrudeShape(wood, front, bar(c - 0.95, Z(sill), c + 0.95, Z(20.2)), 0.05, 0.12)
    if (D) {
      flatShape(sand, front, bar(c - 0.025, Z(sill), c + 0.025, Z(20.2)), 0.14)
      for (const k of [-1, 1]) for (const z of [18.2, 19.5]) flatShape(slate, front, bar(c + k * 0.5 - 0.38, Z(z), c + k * 0.5 + 0.38, Z(z) + 0.09), 0.14)
      extrudeShape(sand, front, circle(c, Z(20.72), 0.36, 14), 0.05, 0.12)
    }
    // steps up from the walk
    for (let i = 0, m = D ? 3 : 1; i < m; i++) { const q = (m - i) / m; box(gran, X - 0.3, c - 1.75 - (1 - q) * 0.6, X + 0.6 + (1 - q) * 1.2, c + 1.75 + (1 - q) * 0.6, 0, Z(17.1 + 0.55 * q)) }
    // the string course under the great window
    carry(sand, f, c - 2.6, c + 2.6, [[-0.02, Z(23.0)], [0.14, Z(23.0)], [0.14, Z(23.12)], [-0.02, Z(23.3)]])
    // the great window: three lights under a round of tracery
    {
      const w = 2.7, z0 = 23.55, zs = 26.85, rise = 1.72, m = D ? 9 : 5
      if (D) extrudeShape(sand, f, pointed(c, w + 0.7, Z(z0) - 0.2, Z(zs), Z(zs) + rise + 0.42, m), 0, 0.12); else flatShape(sand, f, pointed(c, w + 0.7, Z(z0) - 0.2, Z(zs), Z(zs) + rise + 0.42, m), 0.04)
      const g = D ? 0.14 : 0.065, t = D ? 0.17 : 0.09
      flatShape(win, f, pointed(c, w, Z(z0), Z(zs), Z(zs) + rise, m), g)
      for (const s of [-0.45, 0.45]) flatShape(sand, f, bar(c + s - 0.075, Z(z0), c + s + 0.075, Z(26.55)), t)
      if (D) {
        for (const s of [-0.9, 0, 0.9]) { const q = pointedBand(c + s, 0.72, 0.9, Z(26.3), Z(26.35), 0.42, 0.55, 5); flatShape(sand, f, q, t) }
        rose(f, c, 27.62, 0.66, t)
        for (const k of [-1, 1]) flatShape(sand, f, [[c + k * 0.42, Z(26.85)], [c + k * 0.54, Z(26.85)], [c + k * 0.98, Z(27.75)], [c + k * 0.86, Z(27.78)]], t)
      } else flatShape(sand, f, bar(c - 1.3, Z(26.6), c + 1.3, Z(26.74)), t)
    }
    for (const k of [-1, 1]) {
      buttress(f, c + k * 3.12, D ? 1.14 : 1.2, [[23.0, 0.95], [26.6, 0.5]])
      // gablets on the two stages
      const gab = (z: number, d: number, w: number, h: number) => { extrudeShape(gran, f, [[c + k * 3.12 - w / 2, Z(z)], [c + k * 3.12 + w / 2, Z(z)], [c + k * 3.12, Z(z + h)]], 0, d); if (D) for (const q of [-1, 1]) solid(sand, f, [[c + k * 3.12 + q * (w / 2 + 0.05), Z(z) - 0.02], [c + k * 3.12, Z(z + h)], [c + k * 3.12, Z(z + h) + 0.16], [c + k * 3.12 + q * (w / 2 + 0.05), Z(z) + 0.14]], -0.02, d + 0.06) }
      gab(23.0, 0.95, 1.2, 1.35); gab(26.6, 0.5, 0.95, 1.2)
      if (D) {
        flatShape(win, f, bar(c + k * 2.36 - 0.1, Z(20.7), c + k * 2.36 + 0.1, Z(21.7)), 0.04)
        // the pinnacled shafts beside the window's foot
        const s = c + k * 1.95; solid(sand, f, bar(s - 0.11, Z(22.4), s + 0.11, Z(24.2)), 0, 0.2); solid(sand, f, [[s - 0.11, Z(24.2)], [s + 0.11, Z(24.2)], [s, Z(24.9)]], 0.02, 0.18)
      }
      // the buttresses that face the side lawns
      const g = k < 0 ? S(CS) : N(CN)
      buttress(g, xz(g, 21.6), 1.3, [[23.5, 1.0], [27.4, 0.5]])
    }
    // the cross
    const t = D ? 0.13 : 0.17, zc = Z(30.75)
    box(sand, X - 0.55, c - 0.28, X - 0.1, c + 0.28, zc - 0.05, zc + 0.3)
    box(sand, X - 0.33 - t / 2, c - t / 2, X - 0.33 + t / 2, c + t / 2, zc + 0.3, zc + 1.45); box(sand, X - 0.33 - t / 2, c - 0.46, X - 0.33 + t / 2, c + 0.46, zc + 0.87, zc + 0.87 + t)
    if (D) for (const [y, z] of [[-0.42, 0.93], [0.42, 0.93], [0, 1.4]]) box(sand, X - 0.33 - t * 0.5, c + y - 0.12, X - 0.33 + t * 0.5, c + y + 0.12, zc + z - 0.12, zc + z + 0.12)
  }

  // ============================================================ the transepts
  {
    const x0 = -9.2, x1 = -0.3, ys = -2.6, yn = 16.55
    prismY(gran, ys + 0.5, yn - 0.5, [[x0, 0], [x1, 0], [x1, Z(26.3)], [TX, Z(28.2)], [x0, Z(26.3)]])
    roofY(ys + 0.4, yn - 0.4, [[x0 - 0.15, 26.45], [TX, 28.45], [x1 + 0.15, 26.45]])
    for (const f of [S(ys), N(yn)]) {
      const c = xz(f, TX)
      extrudeShape(gran, f, bar(c - 4.45, 0, c + 4.45, Z(26.8)), -0.55, 0)
      parapet(f, stepped(c, 4.45, 26.75, 3.1, 27.45, 2.6, 28.5), 26.7, -0.55, 0, f.n[1] < 0)
      if (f.n[1] < 0) {
        // the south window shows over the parish house roof
        const m = D ? 9 : 5
        if (D) extrudeShape(sand, f, pointed(c, 3.0, Z(22.5), Z(25.55), Z(27.25), m), 0, 0.09); else flatShape(sand, f, pointed(c, 3.0, Z(22.5), Z(25.55), Z(27.25), m), 0.03)
        flatShape(win, f, pointed(c, 2.45, Z(22.5), Z(25.55), Z(26.95), m), D ? 0.11 : 0.055)
      } else {
        roundel(f, c, 25.0, 1.15, 0.28)
        for (const e of [-1.25, 1.25]) lancet(f, c + e, 1.15, 19.4, 24.0)
        for (const e of [-1.7, 0, 1.7]) lancet(f, c + e, 0.8, 14.3, 16.4)
        if (D) for (const e of [-1.9, -1.0, 1.0, 1.9]) lancet(f, c + e, 0.55, 10.9, 12.4)
        carry(sand, f, c - 4.45, c + 4.45, [[-0.02, Z(17.4)], [0.12, Z(17.4)], [0.12, Z(17.52)], [-0.02, Z(17.7)]])
        for (const e of [-3.95, 3.95]) buttress(f, c + e, 1.0, [[21, 1.0], [24.8, 0.5]])
      }
      if (D && f.n[1] < 0) {
        rose(f, c, 25.72, 1.08, 0.14)
      }
    }
  }

  // ============================================================ choir, chancel and west end
  {
    const x0 = -22.6, ys = 2.9, yn = 13.4
    prismX(gran, -20.0, -9, [[ys, 0], [yn, 0], [yn, Z(24.75)], [YC, Z(28.15)], [ys, Z(26.2)]])
    prismX(gran, x0 + 0.6, -19.9, [[ys, 0], [10.6, 0], [10.6, Z(26.1)], [YC, Z(28.15)], [ys, Z(26.1)]])
    // the slope runs on over the north side of the choir and down to the parish house on the south
    roofX(-20.1, -9, [[YC, 28.42], [yn + 0.2, 24.95]])
    roofX(-14, -9, [[-2.7, 23.55], [YC, 28.42]])
    roofX(x0 + 0.5, -14, [[2.7, 26.35], [YC, 28.42]]); roofX(x0 + 0.5, -20, [[YC, 28.42], [10.8, 26.35]])
    block(-14, -2.6, -9, ys, 23.2)
    prismX(gran, -14, -9, [[-2.6, Z(23)], [ys, Z(23)], [ys, Z(26.1)], [-2.6, Z(23.3)]])
    // north side: tall windows over a lower range
    const f = N(yn)
    for (const x of [-12.2, -16.8]) lancet(f, xz(f, x), 1.35, 22.4, 24.45, 0.9)
    buttress(f, xz(f, -14.5), 0.8, [[23.2, 0.6]])
    block(-20, yn, -9.2, 16.85, 21.55); quadO(slate, [-20.15, 17.05, Z(21.55)], [-9.2, 17.05, Z(21.55)], [-9.2, yn, Z(22.0)], [-20.15, yn, Z(22.0)], [0, 0, 1])
    solid(sand, N(16.85), bar(9.2, Z(21.33), 20.15, Z(21.56)), -0.3, 0.2)
    const g = N(16.85)
    for (const x of [-11.0, -14.6, -18.2]) for (const e of [-0.5, 0.5]) lancet(g, xz(g, x + e), 0.6, 17.6, 20.6)
    for (const x of [-12.8, -16.4]) buttress(g, xz(g, x), 0.6, [[19.6, 0.6]])
    const nw = W(-20)
    for (const y of [14.4, 15.7]) lancet(nw, -y, 0.62, 18.2, 20.0)

    // the west wall behind the high altar
    const w = W(x0), c = -YC
    extrudeShape(gran, w, bar(c - 3.85, 0, c + 3.85, Z(26.6)), -0.65, 0)
    parapet(w, stepped(c, 3.85, 26.5, 3.05, 27.3, 2.5, 28.55), 26.5, -0.65, 0)
    for (const e of [-3.35, 3.35]) buttress(w, c + e, 1.0, [[15.5, 1.1], [21, 0.75], [25, 0.4]])
    {
      const m = D ? 9 : 5, z0 = 21.2, zs = 24.0, rise = 2.3
      if (D) extrudeShape(sand, w, pointed(c, 4.2, Z(z0) - 0.2, Z(zs), Z(zs) + rise + 0.4, m), 0, 0.1); else flatShape(sand, w, pointed(c, 4.2, Z(z0) - 0.2, Z(zs), Z(zs) + rise + 0.4, m), 0.03)
      flatShape(win, w, pointed(c, 3.6, Z(z0), Z(zs), Z(zs) + rise, m), D ? 0.12 : 0.055)
      for (const s of [-0.62, 0.62]) flatShape(sand, w, bar(c + s - 0.08, Z(z0), c + s + 0.08, Z(24.0)), D ? 0.15 : 0.08)
      if (D) { rose(w, c, 24.95, 0.86, 0.15); for (const s of [-1.2, 0, 1.2]) flatShape(sand, w, pointedBand(c + s, 1.02, 1.2, Z(23.5), Z(23.55), 0.5, 0.64, 5), 0.15) }
    }
    if (D) extrudeShape(sand, w, bar(c - 2.7, Z(15.7), c + 2.7, Z(19.2)), 0, 0.05); else flatShape(sand, w, bar(c - 2.7, Z(15.7), c + 2.7, Z(19.2)), 0.02)
    const w2: Face = { o: [x0 - (D ? 0.05 : 0.01), 0, 0], n: [-1, 0] }
    for (const s of [-1.7, 0, 1.7]) { flatShape(win, w2, pointed(c + s, 1.25, Z(16.0), Z(17.9), Z(18.95), n), 0.05); if (D) flatShape(sand, w2, bar(c + s - 0.05, Z(16), c + s + 0.05, Z(18.6)), 0.08); lancet(w, c + s, 1.05, 11.0, 13.9); casement(w, c + s, 1.05, 8.4, 9.2, 1, 0) }

    // the two chimney stacks, louvred on every side
    for (const [y0, y1] of [[0.8, 3.4], [10.35, 12.95]]) {
      const a = -20.6, b = -18.0, cc = 0.32, ring: XY[] = [[a + cc, y0], [b - cc, y0], [b - cc, y0 + cc], [b, y0 + cc], [b, y1 - cc], [b - cc, y1 - cc], [b - cc, y1], [a + cc, y1], [a + cc, y1 - cc], [a, y1 - cc], [a, y0 + cc], [a + cc, y0 + cc]]
      const zt = Z(29.25)
      gran.loft([ring.map(([x, y]) => [x, y, 0] as V3), ring.map(([x, y]) => [x, y, zt] as V3)])
      box(sand, a - 0.02, y0 - 0.02, b + 0.02, y1 + 0.02, zt - 0.02, zt + 0.16)
      const cy = (y0 + y1) / 2, cx = (a + b) / 2
      for (const f of [W(a, cy), E(b, cy), S(y0, cx), N(y1, cx)]) for (const e of [-0.36, 0.36]) flatShape(slate, f, D ? pointed(e, 0.42, Z(27.5), Z(28.55), Z(28.95), 4) : bar(e - 0.21, Z(27.5), e + 0.21, Z(28.85)), 0.03)
    }
  }

  // ============================================================ the tall gabled block south of the choir
  {
    const x0 = -19.9, x1 = -13.85, ys = -2.6, c = -16.85
    prismY(gran, ys + 0.4, 5, [[x0, 0], [x1, 0], [x1, Z(26.9)], [c, Z(28.05)], [x0, Z(26.9)]])
    roofY(ys + 0.4, 5.2, [[x0 + 0.05, 27.0], [c, 28.3], [x1 - 0.05, 27.0]])
    const f = S(ys)
    extrudeShape(gran, f, bar(x0, 0, x1, Z(27.0)), -0.45, 0)
    parapet(f, [[x0 + 0.45, 27.35], [x0 + 1.0, 27.35], [c, 28.4], [x1 - 1.0, 27.35], [x1 - 0.45, 27.35]], 26.9, -0.45, 0, true)
    for (const e of [x0 + 0.62, x1 - 0.62]) { buttress(f, e, 1.1, [[17.2, 0.55], [21.3, 0.28]]); if (D) solid(gran, f, bar(e - 0.55, Z(21.5), e + 0.55, Z(26.9)), 0, 0.2) }
    if (D) carry(sand, f, x0 + 1.2, x1 - 1.2, [[-0.02, Z(21.7)], [0.18, Z(21.7)], [0.1, Z(21.95)], [-0.02, Z(22.0)]])
    roundel(f, c, 26.05, 0.86, 0.24, sand)
    if (D) extrudeShape(gran, f, circle(c, Z(26.05), 0.84, 20), 0.07, 0.08)
    if (D) { const lob: XY[] = []; for (let k = 0; k < 6; k++) lob.push(...arc(c + Math.cos(k * Math.PI / 3) * 0.48, Z(26.05) + Math.sin(k * Math.PI / 3) * 0.48, 0.32, k * 60 - 78, k * 60 + 78, 5)); flatShape(sand, f, lob, 0.1) }
    for (const x of [-17.45, -16.4]) lancet(f, x, 0.62, 18.15, 19.85)
    casement(f, -16.95, 2.35, 14.0, 15.7, 3, 0)
    casement(f, -16.15, 1.4, 9.45, 11.65, 2, 10.85); casement(f, -18.2, 1.2, 9.45, 11.65, 2, 10.85)
    const w = W(x0)
    for (const y of [-1.5, -0.35]) lancet(w, -y, 0.6, 18.15, 19.85)
    casement(w, 0.9, 1.5, 14.0, 15.7, 2, 0); casement(w, 0.9, 2.0, 9.45, 11.65, 3, 10.85)
  }

  // ============================================================ the parish house
  {
    // the gabled range, its chimney on the south wall
    const x0 = -8.85, x1 = -0.45, c = -4.65, ys = -14.2, E0 = 20.3, R0 = 22.5
    prismY(gran, ys, -2.5, [[x0, 0], [x1, 0], [x1, Z(E0)], [c, Z(R0 - 0.2)], [x0, Z(E0)]])
    roofY(ys - 0.1, -2.6, [[x0 - 0.3, 20.35], [c, R0], [x1 + 0.3, 20.35]])
    box(gran, -5.5, ys, -3.8, ys + 0.95, Z(21), Z(24.45)); box(sand, -5.58, ys - 0.06, -3.72, ys + 1.0, Z(24.4), Z(24.58))
    const f = S(ys)
    // piers and the two blind arches that hold the lower windows
    for (const s of [x0 + 0.45, x1 - 0.45]) { buttress(f, s, 0.95, [[16.6, 0.42], [19.4, 0.2]]) }
    for (const s of [-6.75, -2.5]) {
      if (D) extrudeShape(gran, f, pointedBand(s, 2.15, 2.75, Z(11), Z(15.75), 1.5, 1.85, 8), 0, 0.16)
      casement(f, s, 0.62, 17.85, 19.4, 1, 0); casement(f, s, 1.3, 14.5, 15.95, 2); casement(f, s, 1.25, 11.3, 12.6, 2, 0)
    }
    const e = E(x1)
    for (const y of [-12.1, -9.0]) { casement(e, y, 0.62, 17.85, 19.4, 1, 0); casement(e, y, 1.3, 14.5, 15.95, 2); casement(e, y, 1.25, 12.75, 13.75, 2, 0); if (D) extrudeShape(gran, e, pointedBand(y, 2.05, 2.6, Z(12), Z(15.75), 1.45, 1.75, 8), 0, 0.16) }
    for (const y of [-13.75, -10.55, -7.45]) buttress(e, y, 0.75, [[16.6, 0.45], [19.0, 0.2]])
    const w = W(x0)
    casement(w, 13.3, 0.55, 17.85, 19.4, 1, 0); casement(w, 13.3, 0.55, 14.5, 15.95, 1, 0)
    // the entrance bay beside the church
    const bx = 0.75, b = E(bx), by = -4.75
    prismX(gran, -3.5, bx, [[-6.75, 0], [-2.5, 0], [-2.5, Z(20.9)], [by, Z(21.9)], [-6.75, Z(20.9)]])
    roofX(-4, bx - 0.4, [[-6.85, 21.0], [by, 22.05], [-2.6, 21.0]])
    parapet(b, stepped(by, 2.1, 21.0, 1.5, 21.5, 1.2, 22.2), 20.8, -0.4, 0)
    if (D) solid(sand, b, pointedBand(by, 1.9, 2.5, Z(15.8), Z(17.2), 1.45, 1.85, 8), 0, 0.12); else flatShape(sand, b, pointedBand(by, 1.9, 2.5, Z(15.8), Z(17.2), 1.45, 1.85, 4), 0.03)
    flatShape(wood, b, pointed(by, 1.9, Z(15.9), Z(17.2), Z(18.65), D ? 8 : 4), 0.06)
    if (D) flatShape(sand, b, bar(by - 0.025, Z(15.9), by + 0.025, Z(18.5)), 0.08)
    lancet(b, by, 1.05, 19.0, 20.65, 0.75); if (D) flatShape(sand, b, bar(by - 0.05, Z(19), by + 0.05, Z(20.45)), 0.11)
  }
  {
    // the hipped range west of it
    const x0 = -15.3, x1 = -8.8, ys = -12.4, yn = -2.6, ry = -7.5, ze = 20.35, zr = 23.2, o = 0.3
    block(x0, ys, x1, yn, 20.3)
    const a: V3 = [x0 - o, ys - o, Z(ze)], b: V3 = [x1, ys - o, Z(ze)], c: V3 = [x0 - o, yn, Z(ze)], r0: V3 = [-10.4, ry, Z(zr)], r1: V3 = [-5.6, ry, Z(zr)]
    quadO(slate, a, [x1 + 1.2, ys - o, Z(ze)], r1, r0, [0, -1, 1]); triO(slate, a, c, r0, [-1, 0, 1]); quadO(slate, c, [x1 + 1.2, yn, Z(ze)], r1, r0, [0, 1, 1]); triO(slate, [x1 + 1.2, ys - o, Z(ze)], [x1 + 1.2, yn, Z(ze)], r1, [1, 0, 1])
    quadO(slate, a, b, [x1, yn, Z(ze)], c, [0, 0, -1])
    for (const [g, s0, s1] of [[S(ys), x0, x1], [W(x0), -yn, -ys]] as [Face, number, number][]) carry(sand, g, s0, s1, [[-0.02, Z(20.02)], [0.14, Z(20.02)], [0.26, Z(20.26)], [0.26, Z(20.36)], [-0.02, Z(20.36)]])
    const f = S(ys), w = W(x0)
    for (const s of [-13.45, -10.25]) { casement(f, s, 1.2, 17.45, 18.85, 2, 0); casement(f, s, 1.2, 14.3, 15.75, 2, 0); casement(f, s, 1.2, 11.1, 12.45, 2, 0) }
    for (const y of [-10.7, -7.4]) { casement(w, -y, 1.2, 17.45, 18.85, 2, 0); casement(w, -y, 1.2, 14.3, 15.75, 2, 0); casement(w, -y, 1.2, 11.1, 12.45, 2, 0) }
    casement(w, 4.4, 0.6, 17.45, 18.85, 1, 0); casement(w, 4.4, 0.6, 11.1, 12.45, 1, 0)
  }

  // ============================================================ the tower
  {
    const sq = (h: number, z: number): V3[] => [[TX - h, TY - h, Z(z)], [TX + h, TY - h, Z(z)], [TX + h, TY + h, Z(z)], [TX - h, TY + h, Z(z)]]
    gran.loft([sq(4.45, 22), sq(4.45, 31.3)]); sand.loft([sq(4.45, 31.3), sq(4.1, 31.85)]); gran.loft([sq(4.1, 31.85), sq(4.1, 33.1)]); sand.cap(sq(4.1, 33.1), true)
    sand.loft([sq(3.3, 33.1), sq(3.3, 41.55)])
    gran.loft([sq(3.38, 41.5), sq(3.38, 42.8)]); gran.cap(sq(3.38, 41.5), false); sand.loft([sq(3.46, 42.75), sq(3.46, 42.95)]); sand.cap(sq(3.46, 42.75), false); sand.cap(sq(3.46, 42.95), true)
    slate.loft([sq(3.2, 42.95), sq(0.02, 44.95)])
    if (D) for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { // hips of the copper roof
      const p = (k: number, z: number, d: number): V3[] => [[TX + a * k + d * b, TY + b * k - d * a, Z(z)], [TX + a * k - d * b, TY + b * k + d * a, Z(z)]]
      const q0 = p(3.2, 43.03, 0.07), q1 = p(0.05, 45.0, 0.02); quadO(slate, q0[0], q0[1], q1[1], q1[0], [a, b, 2])
    }
    // the corner piers, five-sided at the top
    for (const a of [-1, 1]) for (const b of [-1, 1]) {
      const ring = (i: number, o: number, c: number, z: number): V3[] => {
        const r: XY[] = [[i, i], [o, i], [o, o - c], [o - c, o], [i, o]]
        const q = r.map(([x, y]): V3 => [TX + a * x, TY + b * y, Z(z)]); return a * b > 0 ? q : q.reverse()
      }
      gran.loft([ring(1.95, 3.92, 0.3, 33.05), ring(1.95, 3.92, 0.3, 38.4)]); sand.loft([ring(1.95, 3.92, 0.3, 38.4), ring(1.95, 3.72, 0.95, 38.75)])
      gran.loft([ring(1.95, 3.72, 0.95, 38.75), ring(1.95, 3.72, 0.95, 40.7)]); sand.loft([ring(1.95, 3.72, 0.95, 40.7), ring(1.95, 3.72, 0.95, 41.45), ring(1.95, 3.35, 0.85, 41.75)]); sand.cap(ring(1.95, 3.35, 0.85, 41.75), true)
    }
    const faces: Face[] = [S(TY - 3.3, TX), N(TY + 3.3, TX), W(TX - 3.3, TY), E(TX + 3.3, TY)]
    for (const f of faces) {
      const at = (d: number): Face => ({ o: [f.o[0] + f.n[0] * d, f.o[1] + f.n[1] * d, 0], n: f.n })
      for (const s of [-0.93, 0.93]) {
        flatShape(slate, f, pointed(s, 1.12, Z(33.6), Z(37.4), Z(38.4), n + 1), 0.03)
        if (D) for (let i = 0; i < 9; i++) flatShape(gran, f, bar(s - 0.54, Z(34.25 + i * 0.38), s + 0.54, Z(34.35 + i * 0.38)), 0.06)
        if (D) solid(sand, f, pointedBand(s, 1.12, 1.72, Z(33.6), Z(37.4), 1.0, 1.42, n + 1), 0, 0.22)
      }
      // the pierced balustrade
      const g = at(0.42)
      if (D) { solid(sand, g, bar(-1.95, Z(33.98), 1.95, Z(34.14)), -0.1, 0.1); solid(sand, g, bar(-1.95, Z(33.08), 1.95, Z(33.24)), -0.1, 0.1); for (let i = 0; i < 12; i++) { const s0 = -1.95 + i * 0.325, up = i % 2; solid(sand, g, up ? [[s0, Z(33.24)], [s0 + 0.09, Z(33.24)], [s0 + 0.325, Z(33.98)], [s0 + 0.235, Z(33.98)]] : [[s0 + 0.235, Z(33.24)], [s0 + 0.325, Z(33.24)], [s0 + 0.09, Z(33.98)], [s0, Z(33.98)]], -0.05, 0.05) } }
      else solid(sand, g, bar(-1.95, Z(33.08), 1.95, Z(34.1)), -0.05, 0.05)
      // the moulding, four little windows and the cornice over them
      carry(sand, f, -1.95, 1.95, [[-0.02, Z(38.95)], [0.3, Z(39.05)], [0.3, Z(39.2)], [-0.02, Z(39.3)]])
      for (const s of [-1.24, -0.58, 0.58, 1.24]) {
        flatShape(win, f, bar(s - 0.19, Z(39.95), s + 0.19, Z(40.9)), 0.05)
        if (D) { solid(sand, f, [[s - 0.27, Z(40.95)], [s + 0.27, Z(40.95)], [s, Z(41.2)]], 0, 0.14); extrudeShape(sand, f, bar(s - 0.27, Z(39.35), s + 0.27, Z(39.8)), 0, 0.1) }
      }
      if (D) carry(sand, f, -1.95, 1.95, [[-0.02, Z(41.25)], [0.16, Z(41.3)], [0.16, Z(41.5)], [-0.02, Z(41.55)]])
      for (const s of D ? [-1.82, 0, 1.82] : [0]) { extrudeShape(sand, f, bar(s - 0.14, Z(s ? 38.6 : 33.6), s + 0.14, Z(41.55)), 0, 0.3); extrudeShape(sand, f, [[s - 0.18, Z(41.55)], [s + 0.18, Z(41.55)], [s, Z(42.25)]], 0, 0.3) }
      // the bold crockets on the piers, and the small lancets at the foot
      if (D) {
        const q = at(0.62)
        for (const s of [-2.35, 2.35]) { solid(sand, q, bar(s - 0.09, Z(37.2), s + 0.09, Z(38.3)), 0, 0.16); solid(sand, q, [[s - 0.2, Z(38.3)], [s + 0.2, Z(38.3)], [s + 0.06, Z(39.2)], [s, Z(39.6)], [s - 0.06, Z(39.2)]], -0.15, 0.16) }
      }
      if (f.n[0] <= 0) for (const s of [-1.0, 1.0]) lancet(at(1.15), s, 0.5, 29.1, 30.4)
    }
    // gablets at three corners of the base; the stair turret takes the fourth
    for (const [a, b] of [[1, -1], [1, 1], [-1, 1]]) { const x = TX + a * 4.2, y = TY + b * 4.2; box(gran, x - 0.45, y - 0.45, x + 0.45, y + 0.45, Z(25), Z(31), null); const q: V3[] = [[x - 0.52, y - 0.52, Z(31)], [x + 0.52, y - 0.52, Z(31)], [x + 0.52, y + 0.52, Z(31)], [x - 0.52, y + 0.52, Z(31)]]; for (let i = 0; i < 4; i++) sand.tri(q[i], q[(i + 1) % 4], [x, y, Z(32.1)]); sand.cap(q, false) }
    {
      const cx = -9.35, cy = 2.4, oct = (r: number, z: number): V3[] => arc(cx, cy, r, 22.5, 337.5, 7).map(([x, y]) => [x, y, Z(z)])
      gran.loft([oct(1.42, 20), oct(1.42, 30.7)]); sand.loft([oct(1.42, 30.7), oct(1.33, 30.95)]); gran.loft([oct(1.33, 30.95), oct(1.33, 32.75)]); sand.loft([oct(1.42, 32.75), oct(1.42, 33.05), oct(0.7, 33.6)]); sand.cap(oct(1.42, 32.75), false); sand.cap(oct(0.7, 33.6), true)
      if (D) for (const a of [180, 225, 270]) { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), h = 1.42 * Math.cos(Math.PI / 8), f: Face = { o: [cx + c * h, cy + s * h, 0], n: [c, s] }; flatShape(win, f, bar(-0.09, Z(28.7), 0.09, Z(29.9)), 0.03) }
    }
    // the blue neon cross on the west side, 12 by 7.5 feet
    const w = W(TX - 4.05, TY), t = D ? 0.09 : 0.14
    solid(neon, w, bar(-t, Z(36.65), t, Z(40.3)), -0.06, 0.06); solid(neon, w, bar(-1.14, Z(39.1) - t, 1.14, Z(39.1) + t), -0.065, 0.065)
    if (D) for (const z of [36.8, 38.9, 40.1]) box(slate, TX - 4.02, TY - 0.05, TX - 3.3, TY + 0.05, Z(z), Z(z) + 0.1)
  }

  // ============================================================ the classroom wing of 1957 and 2005: tan brick, flat roofs
  {
    const wing = (x0: number, y0: number, x1: number, y1: number, z: number) => { box(sand, x0, y0, x1, y1, 0, Z(z), sand) }
    wing(-23.2, 19.8, -8.2, 40.4, 20.4); wing(-23.2, 40.4, 3.4, 57.4, 20.3)
    box(sand, -19.2, 16.8, -8.6, 19.8, 0, Z(16.6)) // the glazed link to the church
    // bays of windows, three storeys, between brick piers
    const rows: [number, number][] = [[10.2, 12.2], [13.6, 15.9], [17.4, 19.6]]
    const bays = (f: Face, s0: number, s1: number, count: number, from = 0) => {
      const p = (s1 - s0) / count
      for (let i = 0; i <= count; i++) { const c = s0 + p * i; extrudeShape(sand, f, bar(Math.max(s0, c - 0.28), 0, Math.min(s1, c + 0.28), Z(20.1)), -0.05, D ? 0.2 : 0.14) }
      for (let i = 0; i < count; i++) for (const [a, b] of rows.slice(from)) {
        const l = s0 + p * i + 0.45, r = s0 + p * (i + 1) - 0.45
        flatShape(win, f, bar(l, Z(a), r, Z(b)), 0.05)
        if (D) for (let k = 1; k < 5; k++) { const c = l + (r - l) * k / 5; flatShape(sand, f, bar(c - 0.05, Z(a), c + 0.05, Z(b)), 0.08) }
      }
      for (const z of [12.75, 16.65, 20.1]) carry(sand, f, s0, s1, [[-0.02, Z(z)], [0.26, Z(z)], [0.26, Z(z) + 0.2], [-0.02, Z(z) + 0.2]])
    }
    const e = E(-8.2)
    bays(e, 24.4, 40.2, 3)
    // the stair bay by the church: five tall bands of glass
    for (let k = 0; k < 5; k++) flatShape(win, e, bar(20.3 + k * 0.76, Z(11.2 + (4 - k) * 0.35), 20.86 + k * 0.76, Z(19.6)), 0.05)
    bays(S(40.4), -7.9, 3.1, 2); bays(N(57.4), -3.4, 23.2, 5, 0)
    flatShape(win, E(-8.6), bar(17.2, Z(11.5), 19.4, Z(16.0)), 0.04);
    // the open screen round the roof plant
    const t = 0.18, z0 = Z(20.3), z1 = Z(22.1)
    box(sand, -21.9, 54.5, -1.3, 54.5 + t, z0, z1); box(sand, -21.9, 45.6, -21.9 + t, 54.5, z0, z1); box(sand, -1.3 - t, 46.6, -1.3, 54.5, z0, z1); box(sand, -14.8, 46.6, -1.3, 46.6 + t, z0, z1)
    for (const [x0, y0, x1, y1, z] of [[-20.3, 47.6, -18, 53.2, 21.5], [-13.6, 49.2, -11.6, 53.5, 21.35], [-9, 49.2, -2.8, 51.2, 21.95]]) box(slate, x0, y0, x1, y1, z0, Z(z))
  }

  // ============================================================ the hall of 2005: granite over an open drive
  {
    const x0 = -45.7, x1 = -23.2, y0 = 22.3, y1 = 50.8, rx = -34.7, FL = 12.4
    box(gran, x0, y0, x1, y1, Z(FL), Z(21.1), null)
    const k = 0.37, o = 0.35, ez = 25.2 - k * (rx - x0 + o), a: V3 = [x0 - o, y0, Z(ez)], b: V3 = [x0 - o, y1 + o, Z(ez)], c: V3 = [x1 + 0.1, y1 + o, Z(ez)], d: V3 = [x1 + 0.1, y0, Z(ez)], r0: V3 = [rx, y0, Z(25.2)], r1: V3 = [rx, 47.3, Z(25.2)]
    quadO(slate, a, b, r1, r0, [-1, 0, 2]); quadO(slate, d, c, r1, r0, [1, 0, 2]); triO(slate, b, c, r1, [0, 1, 2]); quadO(slate, a, b, c, d, [0, 0, -1])
    solid(sand, W(x0), bar(-y1 - o, Z(ez) - 0.25, -y0, Z(ez) + 0.01), -0.1, o); solid(sand, N(y1), bar(-x1, Z(ez) - 0.25, -x0 + o, Z(ez) + 0.01), -0.1, o)
    // the south front: a stepped gable
    const f = S(y0 - 0.45, 0)
    solid(gran, f, bar(-42.9, Z(FL), -26.3, Z(23.0)), -0.5, 0)
    parapet(f, stepped(rx, 8.3, 23.0, 7.1, 23.25, 6.6, 25.55), 22.9, -0.5, 0)
    triO(gran, [x0, y0, Z(21)], [x1, y0, Z(21)], [rx, y0, Z(25.05)], [0, -1, 0])
    roundel(f, rx, 22.6, 0.95, 0.24)
    for (const [s, w, lo] of [[-39.6, 1.8, 0], [rx, 2.3, 0.35], [-29.8, 1.8, 0]]) { casement(f, s, w, 13.5, 15.6, 2); casement(f, s, w, 17.2 - lo, 19.6 + lo * 2, 2, 18.9) }
    const w = W(x0), g = N(y1)
    for (let i = 0; i < 6; i++) { const y = y0 + 2.45 + i * 4.72; casement(w, -y, 1.9, 13.5, 15.6, 2); casement(w, -y, 1.9, 17.2, 19.8, 2, 19.0) }
    for (let i = 0; i < 4; i++) { const x = -42.6 + i * 5.3; casement(g, -x, 1.9, 13.5, 15.6, 2); casement(g, -x, 1.9, 17.2, 19.8, 2, 19.0) }
    // round columns to the west, granite piers at the ends of the drive
    for (let i = 0; i < 7; i++) { const y = y0 + 0.6 + i * (y1 - y0 - 1.2) / 6, m = D ? 12 : 6, r = arc(x0 + 0.6, y, 0.5, 0, 360, m).slice(0, -1); gran.loft([r.map(([x, q]) => [x, q, 0] as V3), r.map(([x, q]) => [x, q, Z(FL)] as V3)]) }
    for (const y of [y0 - 0.45, y1 - 0.9]) for (const x of [-42.9, -35.4, -27.4]) box(gran, x, y, x + 1.2, y + 0.9, 0, Z(FL), null)
    carry(sand, w, -y1, -y0, [[-0.02, Z(FL)], [0.1, Z(FL)], [0.1, Z(FL) + 0.3], [-0.02, Z(FL) + 0.3]])
    // the cricket between the hall and the wing
    prismX(slate, -30.5, -21.3, [[43.1, Z(20.6)], [45.4, Z(20.6)], [44.25, Z(22.2)]])
  }

  // the shed-roofed entrance beside the link, on two posts
  {
    const y0 = 14.7, y1 = 21.8, x0 = -27.6, x1 = -19.3, za = Z(12.1), zb = Z(15.85), t = 0.25
    const q = (d: number): V3[] => [[x0, y0, za + d], [x1, y0, zb + d], [x1, y1, zb + d], [x0, y1, za + d]], a = q(0), b = q(-t)
    quadO(slate, a[0], a[1], a[2], a[3], [0, 0, 1]); quadO(slate, b[0], b[1], b[2], b[3], [0, 0, -1])
    quadO(sand, a[0], a[1], b[1], b[0], [0, -1, 0]); quadO(sand, a[3], a[2], b[2], b[3], [0, 1, 0]); quadO(sand, a[0], a[3], b[3], b[0], [-1, 0, 0]); quadO(sand, a[1], a[2], b[2], b[1], [1, 0, 0])
    for (const y of [15.3, 21.2]) box(sand, x0 + 0.5, y - 0.18, x0 + 0.86, y + 0.18, 0, Z(12.2), null)
    box(gran, -22, 17, -19.2, 21.8, 0, Z(14.4), null)
    flatShape(win, W(-22), bar(-21.2, Z(8.3), -17.6, Z(11.2)), 0.04)
  }

  // ============================================================ the chapel over the wing's east end
  {
    const x0 = 3.4, x1 = 19.1, y0 = 40.7, y1 = 56.8, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, k = 0.5, zr = 27.6
    const h = (x1 - x0) / 2, v = (y1 - y0) / 2, ze = zr - k * h
    block(x0, y0, x1, y1, ze)
    prismY(gran, y0, y1, [[x0, Z(ze - 0.05)], [x1, Z(ze - 0.05)], [cx, Z(zr - 0.25)]]); prismX(gran, x0, x1, [[y0, Z(ze - 0.05)], [y1, Z(ze - 0.05)], [cy, Z(zr - 0.25)]])
    roofY(y0 + 0.3, y1 - 0.3, [[x0, ze], [cx, zr], [x1, ze]]); roofX(x0 + 0.3, x1 - 0.3, [[y0, zr - k * v], [cy, zr], [y1, zr - k * v]])
    for (const [f, c, w] of [[S(y0), cx, h], [N(y1), -cx, h], [E(x1), cy, v], [W(x0), -cy, v]] as [Face, number, number][]) {
      extrudeShape(gran, f, bar(c - w, Z(20.2), c + w, Z(ze + 0.6)), -0.35, 0.05)
      parapet(f, f.n[0] > 0 ? stepped(c, w, ze + 0.75, w - 1.0, ze + 1.3, w - 1.6, zr + 0.35) : [[c - w, ze + 0.6], [c - w + 0.9, ze + 0.6], [c, zr + 0.35], [c + w - 0.9, ze + 0.6], [c + w, ze + 0.6]], ze + 0.5, -0.35, 0.05, f.n[0] > 0)
    }
    const big = (f: Face, s: number, w: number, z0: number, zs: number, rise: number) => {
      const m = D ? 8 : 5
      if (D) extrudeShape(sand, f, pointed(s, w + 0.6, Z(z0) - 0.2, Z(zs), Z(zs) + rise + 0.4, m), 0, 0.12); else flatShape(sand, f, pointed(s, w + 0.6, Z(z0) - 0.2, Z(zs), Z(zs) + rise + 0.4, m), 0.08)
      flatShape(win, f, pointed(s, w, Z(z0), Z(zs), Z(zs) + rise, m), D ? 0.14 : 0.11)
      for (const e of [-w / 6, w / 6]) flatShape(sand, f, bar(s + e - 0.07, Z(z0), s + e + 0.07, Z(zs) + 0.2), D ? 0.17 : 0.14)
    }
    const e = E(x1)
    big(e, cy, 3.0, 21.3, 24.4, 1.9); big(W(x0), -cy, 2.6, 21.6, 24.4, 1.7)
    for (const q of [-2.4, 2.4]) buttress(e, cy + q, 0.8, [[20.4, 0.9], [24.4, 0.45]])
    for (const q of [-7.4, 7.4]) buttress(e, cy + q, 0.9, [[20.4, 0.8], [22.6, 0.4]])
    for (const q of [-5.4, -4.0, 0, 4.0, 5.4]) lancet(e, cy + q, 0.7, 17.6, 19.9)
    const g = N(y1)
    for (const q of [-5, 0, 5]) { lancet(g, -cx + q, 0.8, 17.6, 19.9); casement(g, -cx + q, 1.6, 13.8, 15.6, 2) }
    const s = S(y0)
    roundel({ o: [0, y0 - 0.05, 0], n: [0, -1] }, cx, 24.0, 1.25, 0.28)
    for (const x of [5.6, 8.6]) casement(s, x, 1.3, 17.6, 19.6, 2)
  }

  // ============================================================ the arcade from the chapel to the nave
  {
    const x0 = 12.35, xw = 16.35, y0 = 15.4, y1 = 40.8, rx = 14.35, FL = 16.9
    box(gran, x0, y0, xw, y1, 0, Z(FL), sand)
    roofY(y0, y1, [[x0 - 0.15, 20.45], [rx, 21.2], [xw + 0.25, 20.42]])
    box(sand, x0 + 0.05, y0, xw, y1, Z(20.1), Z(20.35), null)
    const f = E(xw), t = 0.45, gy = 29.2
    // paired open arches: the wall is built round them
    const pair = (a: number, b: number) => {
      if (!D) { // one arch to a bay in the low model
        const m = (a + b) / 2, w = b - a - 0.9
        for (const [l, r] of [[a, m - w / 2], [m + w / 2, b]]) solid(gran, f, bar(l, Z(FL), r, Z(20.35)), -t, 0)
        solid(gran, f, [...ogive(m, w, Z(18.4), 1.35, 3), [m + w / 2, Z(20.35)], [m - w / 2, Z(20.35)]], -t, 0)
        return
      }
      const m = (a + b) / 2, w = (b - a) / 2 - 0.38
      for (const [l, r] of [[a, m - 0.13 - w], [m - 0.13, m + 0.13], [m + 0.13 + w, b]]) solid(gran, f, bar(l, Z(FL), r, Z(20.35)), -t, 0)
      for (const c of [m - 0.13 - w / 2, m + 0.13 + w / 2]) {
        solid(gran, f, [...ogive(c, w, Z(18.75), w * 0.85, n), [c + w / 2, Z(20.35)], [c - w / 2, Z(20.35)]], -t, 0)
        if (D) solid(sand, f, pointedBand(c, w - 0.02, w + 0.2, Z(FL), Z(18.75), w * 0.84, w * 0.85 + 0.12, n), -t + 0.02, 0.05)
      }
      buttress(f, a, 0.55, [[19.0, 0.55]])
    }
    for (let i = 0; i < 4; i++) pair(16 + i * 2.95, 16 + (i + 1) * 2.95)
    for (let i = 0; i < 3; i++) pair(30.6 + i * 3.25, 30.6 + (i + 1) * 3.25)
    // the gate: a cross gable over one wide arch
    const g = E(xw + 1.1), w = 1.7
    for (const [l, r] of [[gy - 1.45, gy - w / 2], [gy + w / 2, gy + 1.45]]) solid(gran, g, bar(l, 0, r, Z(20.6)), -1.5, 0)
    solid(gran, g, [...ogive(gy, w, Z(18.6), 1.3, n + 1), [gy + w / 2, Z(20.6)], [gy - w / 2, Z(20.6)]], -1.5, 0); solid(gran, g, bar(gy - w / 2, 0, gy + w / 2, Z(FL)), -1.5, 0)
    parapet(g, stepped(gy, 1.45, 20.6, 1.05, 20.9, 0.85, 21.35), 20.5, -0.45, 0)
    roofX(rx, xw + 0.8, [[gy - 1.45, 20.5], [gy, 21.1], [gy + 1.45, 20.5]])
    if (D) solid(sand, g, pointedBand(gy, w, w + 0.45, Z(FL), Z(18.6), 1.3, 1.6, 7), 0, 0.08)
    // slender posts and a rail on the garden side
    for (let i = 0; i <= (D ? 10 : 4); i++) { const y = 16.6 + i * (23.6 / (D ? 10 : 4)); box(slate, x0 + 0.1, y - 0.06, x0 + 0.22, y + 0.06, Z(FL), Z(20.15), null) }
    if (D) for (const z of [17.35, 17.9]) box(slate, x0 + 0.12, 16.4, x0 + 0.19, y1, Z(z), Z(z) + 0.07)
  }

  return [
    { part: gran, material: finish('seam-face-granite', 0xb8b3a8) },
    { part: sand, material: finish('sandstone', 0xdecaa8) },
    { part: slate, material: finish('slate', 0x7d858c) },
    { part: win, material: PALETTE.window },
    { part: wood, material: finish('oak-door', 0x8a6248) },
    { part: neon, material: finish('neon-cross', 0x9cc4ee) },
  ]
}

if (import.meta.main)
  await writePair('wsnc-st-pauls-church', "St. Paul's Episcopal Church", build, { bearing: -8.5, height: Z(45), replaces: [] })
