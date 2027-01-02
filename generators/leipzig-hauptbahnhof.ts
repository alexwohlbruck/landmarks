/**
 * Leipzig Hauptbahnhof (OSM relation/9615718, outline way/693100778, Wikidata Q703916):
 * original procedural geometry, CC0-1.0.
 *
 * The terminus of 1902-1915 by William Lossow and Max Hans Kühne: a stone front
 * of almost 300 m to Willy-Brandt-Platz with two entrance halls (Westhalle and
 * Osthalle), a middle section with three bowed colonnades between them, wings
 * that turn the corners, the cross concourse behind, and six parallel train
 * sheds. One building; both files come from this generator.
 *
 * Frame: x east along the front, y north along the tracks, z up, metres, origin
 * at the centroid of the OSM outline (12.3818825, 51.3454288); the building
 * stands at bearing 33.77. z 0 is the street before the front, 108.8 m above
 * sea level. The building is symmetrical about x = 0 except for the signs, the
 * track numbers and the arched porch before the east wing.
 *
 * SOURCES
 *  - Plan: OpenStreetMap contributors (ODbL), outline and building parts, 2026-12.
 *  - Heights and roof shapes: GeoSN, DOM1 and DGM1; rooflights: DOP20
 *    (https://www.geodaten.sachsen.de/), DL-DE-BY-2.0. LoD2 was looked at; it
 *    draws the station as flat blocks and gave nothing.
 *  - Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *    Leipzig-Willy-Brandt-Platz-ggüber-Hauptbahnhof-Westhalle-IMG_1914-8x5B-360x180G-PanoS-18-10-2024.jpg, Joachim Köhler, CC BY-SA 4.0
 *    Leipzig-Willy-Brandt-Platz-ggüber-Hauptbahnhof-IMG_1989-8x5B-360x180G-PanoS-18-10-2024.jpg, Joachim Köhler, CC BY-SA 4.0
 *    Leipzig-Willy-Brandt-Platz-Brandenburger-Straße-IMG_2099-8x5B-360x180G-PanoS-18-10-2024.jpg, Joachim Köhler, CC BY-SA 4.0
 *    Blick_vom_City-Hochhaus_Leipzig_03.jpg, Derbrauni, CC BY 4.0
 *    Hauptbahnhof_leipzig,_Top_View.jpg, Darkking3, CC BY-SA 3.0
 *    Hauptbahnhof_Leipzig_August_2013_02.JPG, Don-kun, CC BY-SA 3.0
 *    Leipzig_Hauptbahnhof_from_the_north.jpg, Matthew Blissett, CC BY-SA 3.0
 *    J41_932_Bf_Leipzig_Hbf,_Ostseite.jpg, Falk2, CC BY-SA 4.0
 *    J39_187_Bf_Leipzig_Hbf,_sächische_Seite.jpg, Falk2, CC BY-SA 4.0
 *    Leipzig_Hbf_(41571442441).jpg, Billie Grace Ward, CC BY 2.0 (Westhalle at night)
 *    2016-01-14_Leipzig_Hauptbahnhof_at_night_by_DCB.jpg, DCB, CC BY-SA 3.0 (inside the sheds)
 *    Leipzig_Hauptbahnhof_(126229663).jpeg, Constantin Müller, CC BY 3.0 (inside the sheds)
 *  Nothing was looked at that may not be used.
 *
 * MEASURED
 *  - From the elevation model, +-0.3 m: every roof (sheds valley 18.8, ridge
 *    25.1, vent 26; concourse eaves 27.6 and 26.2, lantern 37.4; entrance halls
 *    eave 20.3, ledges 23.6 and 25.8, rooflight 33.5 to 37.4; wings 17.4 to
 *    22.4; pavilions 18.4 to 25.6; middle section 20.6 to 24.2), the light
 *    courts, the aisles (14.5 to 13.4).
 *  - From the orthophoto: six rooflights of the sheds (y -50.8 to 110.6, half
 *    width 14.1, on the two outer sheds 10) and the concourse's six pairs.
 *  - From three 360-degree panoramas, whose cameras were fitted to the plan
 *    (0.3 degrees) and rectified onto the facades, +-0.2 m: the window axes,
 *    storeys, cornices, columns, clocks, signs and figures of the west hall,
 *    the west wing, the middle section and the whole east flank.
 *  - Counted: 18 axes in each front wing, 9 on each side of the pavilions, 8
 *    dormers there, 5 pairs of lights in each entrance hall, 3 bays of 5 windows
 *    and 6 columns, 6 sheds, 26 track numbers.
 *
 * ESTIMATED from photos: the depth of all mouldings and reveals; the arches of the north
 * screens (radius 21.35 about z 1.3) and the aisles' ends; the side aisles'
 * glazed bays (the rhythm of narrow and wide pairs is measured); the
 * windows in the entrance halls' side walls and in the plain ends of the
 * middle section; the canopies' posts and brackets.
 *
 * ENTRANCE HALL FRONTS (detail): measured are lights of 1.06 m, a mullion of 0.42 with a thin
 *    rib before it, piers of 1.17 and glass about 1 m behind the piers' faces.
 *    The lights are drawn 1.12 and the mullion 0.3 wide, and the piers stand
 *    0.35 m before the wall (0.1 to 0.2 in the photo), as no shadow is drawn
 *    that would set them off. The grey roof tops of the halls are in the
 *    material of the metal roofs.
 *
 * ASSUMED: the west flank and the east hall mirror the measured ones, with the
 * signs PROMENADEN and DB on both flanks; the windows of the concourse above
 * the wings' roofs (hardly seen in any photo); the wall between sheds and
 * concourse, only seen through the open north end; the roof plant.
 *
 * The hall names over the canopies are blue in reality; they are white here, since
 * blue letters vanish before the blue-grey windows and a seventh material is not allowed.
 *
 * The low model leaves out the aisles' plinth windows and posts, and its giant
 * columns are square.
 *
 * LEFT OUT: tracks, platforms and trains (as on the other stations here); the tile
 * pattern; the coats of arms; shop signs. The figures are plain bodies.
 * SEPARATE BUILDINGS, not in the model or in `replaces`: the car park west of
 * the sheds, the coach terminal with its car park east, the hotels, the signal
 * box, and the platform canopies north of the sheds.
 *
 * NIGHT: windows glow; the signs, clocks and track numbers are white and lit
 * (neon-white). The station's stone is not floodlit in the night photo. The
 * PROMENADEN sign was yellow in the older night photo; in 2024 it is white.
 *
 * MATERIALS: only real glass is named window or glass (facade windows, the sheds'
 *    screens, rooflights, the canopies' panes); doors are solid leaves in the
 *    steel grey under a glazed light, glazing bars are stone or steel. No bare
 *    metal: the sheds' steel is painted and the roofs are dull sheet in every
 *    photo. No lamps: none belongs to what the station is known by.
 *
 * TERRAIN: the drawn ground is 0 to 0.5 m at the front and rises to 3 m at the
 * open north end, where rails and platforms lie on it. No LIFT is needed: every
 * wall and post runs down to z 0.
 */
import { Part, type V3, type MaterialSpec, cross, sub } from './mesh'
import { writeModel } from './london-buckingham-palace'
import { PALETTE, finish } from './palette'
import { closed } from './close-backs'

type XY = [number, number]
type Smooth = V3[] | undefined

const STONE = finish('station-sandstone', 0xe2cda6)
const TILE = finish('station-tiles', 0xcd6648)
const STEEL = finish('station-steel', 0x8d959a)
const WINDOW = { ...PALETTE.window, color: 0x586672 } // the dark slate of the panes in the photos; the renderer adds the sky
const GLASS = finish('glass-skylight', 0xb7c8c1)
const WHITE = finish('neon-white', 0xf6f5ee)

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

function build(detail: boolean) {
  const stone = new Part(), tile = new Part(), steel = new Part(), win = new Part(), glass = new Part(), white = new Part()

  // ===== Kit ===================================================================
  /** A convex polygon turned to face `out`; `smooth` gives its corners their own normals. */
  function poly(p: Part, pts: V3[], out: V3, smooth?: Smooth) {
    for (let i = 1; i < pts.length - 1; i++) {
      let b = i, c = i + 1
      const n = cross(sub(pts[b], pts[0]), sub(pts[c], pts[0]))
      if (Math.hypot(...n) < 1e-6) continue
      if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) [b, c] = [c, b]
      if (smooth) p.tri(pts[0], pts[b], pts[c], [0, 0], [0, 0], [0, 0], [smooth[0], smooth[b], smooth[c]].map(unit))
      else p.tri(pts[0], pts[b], pts[c])
    }
  }
  const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
  const flip = (v: V3): V3 => [-v[0], -v[1], -v[2]]

  /** A vertical wall plane from a to b: `s` runs along it, `d` out of it. */
  function plane(a: XY, b: XY, out: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
    let nx = uy, ny = -ux
    if (nx * out[0] + ny * out[1] < 0) { nx = -nx; ny = -ny }
    const P = (s: number, z: number, d = 0): V3 => [a[0] + ux * s + nx * d, a[1] + uy * s + ny * d, z]
    const N: V3 = [nx, ny, 0], U: V3 = [ux, uy, 0]
    /** A flat piece of the wall. */
    const face = (p: Part, s0: number, s1: number, z0: number, z1: number, d = 0) => {
      if (s1 - s0 > 1e-3 && z1 - z0 > 1e-3) poly(p, [P(s0, z0, d), P(s1, z0, d), P(s1, z1, d), P(s0, z1, d)], N)
    }
    /** A block standing out from depth d0 to d1; `ends` closes its top and bottom. */
    const block = (p: Part, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, ends = 'tb', sides = 'lr') => {
      face(p, s0, s1, z0, z1, d1)
      if (sides.includes('l')) poly(p, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], flip(U))
      if (sides.includes('r')) poly(p, [P(s1, z0, d0), P(s1, z0, d1), P(s1, z1, d1), P(s1, z1, d0)], U)
      if (ends.includes('t')) poly(p, [P(s0, z1, d0), P(s1, z1, d0), P(s1, z1, d1), P(s0, z1, d1)], [0, 0, 1])
      if (ends.includes('b')) poly(p, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1)], [0, 0, -1])
    }
    return { L, P, N, U, face, block }
  }
  type Plane = ReturnType<typeof plane>

  type Op = { z0: number; z1: number; dep?: number; p?: Part; rise?: number; v?: number; h?: number; n?: number; bar?: number }
  /** An opening that starts at the ground is a door: solid leaves up to here, with a glazed light over them in the detail model. */
  const isDoor = (o: Op) => o.z0 <= 0.1, LEAF = 2.45
  type Col = { s: number; w: number; ops: Op[] }

  /**
   * A wall with real openings: each column holds openings one above the other,
   * cut through the wall with their reveals, the glass set back in them and
   * the glazing bars standing on the glass. `d` moves the whole wall.
   */
  function wall(f: Plane, p: Part, s0: number, s1: number, z0: number, z1: number, cols: Col[], d = 0) {
    if (!detail) { // the low model lays its windows on the wall
      f.face(p, s0, s1, z0, z1, d)
      for (const { s, w, ops } of cols) for (const o of ops) plate(f, s, w, o, d + 0.08)
      return
    }
    let at = s0
    for (const { s, w, ops } of [...cols].sort((a, b) => a.s - b.s)) {
      const a = s - w / 2, b = s + w / 2
      f.face(p, at, a, z0, z1, d)
      let z = z0
      for (const o of ops) {
        f.face(p, a, b, z, o.z0, d)
        opening(f, p, s, w, o, d)
        z = o.z1
      }
      f.face(p, a, b, z, z1, d)
      at = b
    }
    f.face(p, at, s1, z0, z1, d)
  }
  function plate(f: Plane, s: number, w: number, o: Op, d: number) {
    const up = o.rise ?? 0, n = up ? 6 : 1, spring = o.z1 - up
    poly(o.p ?? (isDoor(o) ? steel : win), [f.P(s - w / 2, o.z0, d), f.P(s + w / 2, o.z0, d), ...range(n + 1).map((i) => up ? f.P(s + (w / 2) * Math.cos((Math.PI * i) / n), spring + up * Math.sin((Math.PI * i) / n), d) : f.P(i ? s - w / 2 : s + w / 2, o.z1, d))], f.N)
  }
  function opening(f: Plane, p: Part, s: number, w: number, o: Op, d: number) {
    const a = s - w / 2, b = s + w / 2, dep = o.dep ?? 0.35, g = d - dep, gp = o.p ?? win, up = o.rise ?? 0, spring = o.z1 - up
    const { P } = f
    poly(p, [P(a, o.z0, g), P(a, o.z0, d), P(a, spring, d), P(a, spring, g)], f.U)
    poly(p, [P(b, o.z0, g), P(b, o.z0, d), P(b, spring, d), P(b, spring, g)], flip(f.U))
    if (o.z0 > 0.02) poly(p, [P(a, o.z0, g), P(b, o.z0, g), P(b, o.z0, d), P(a, o.z0, d)], [0, 0, 1])
    const n = up ? o.n ?? 6 : 1
    const arc = range(n + 1).map((i): [number, number] => up ? [s - (w / 2) * Math.cos((Math.PI * i) / n), spring + up * Math.sin((Math.PI * i) / n)] : [i ? b : a, o.z1])
    for (let i = 0; i < n; i++) {
      const [x0, y0] = arc[i], [x1, y1] = arc[i + 1]
      poly(p, [P(x0, y0, g), P(x1, y1, g), P(x1, y1, d), P(x0, y0, d)], [f.U[0] * (s - (x0 + x1) / 2), f.U[1] * (s - (x0 + x1) / 2), spring - (y0 + y1) / 2 - 0.01])
      if (up) poly(p, [P(x0, y0, d), P(x1, y1, d), P(x1, o.z1, d), P(x0, o.z1, d)], f.N)
    }
    const leaf = isDoor(o) ? Math.min(LEAF, spring) : o.z0
    if (isDoor(o)) poly(steel, [P(a, o.z0, g), P(b, o.z0, g), P(b, leaf, g), P(a, leaf, g)], f.N)
    poly(gp, [P(a, leaf, g), P(b, leaf, g), ...[...arc].reverse().map(([x, y]) => P(x, y, g))], f.N)
    if (!detail) return
    const t = (o.bar ?? 0.12) / 2, top = (x: number) => up ? spring + up * Math.sqrt(Math.max(0, 1 - ((x - s) / (w / 2)) ** 2)) : o.z1
    const nv = o.v ?? 1, nh = isDoor(o) ? 1 : o.h ?? 1, bars = p === steel ? steel : stone
    for (let i = 1; i <= nv; i++) { const x = a + (w * i) / (nv + 1); f.face(bars, x - t, x + t, o.z0, top(x) - (up ? 0.05 : 0), g + 0.07) }
    for (let i = 1; i <= nh; i++) { const z = isDoor(o) ? leaf : o.z0 + ((spring - o.z0) * i) / (nh + (up ? 0 : 1)); f.face(bars, a, b, z - t, z + t, g + 0.07) }
  }

  /** A moulding along a polyline, mitred at its corners. `prof` runs from the wall at its foot, out, and back to the wall: [depth, height]. */
  function band(p: Part, line: XY[], out: XY, prof: [number, number][], ends = true) {
    const segs = line.slice(1).map((b, i) => plane(line[i], b, out))
    // a turning corner needs its own side: take the side that keeps `out` for the first and follows on
    const nn = segs.map((q) => q.N)
    const off = (i: number, d: number, z: number): V3 => {
      const a = nn[Math.max(0, i - 1)], b = nn[Math.min(nn.length - 1, i)], k = 1 + a[0] * b[0] + a[1] * b[1]
      return [line[i][0] + (d * (a[0] + b[0])) / k, line[i][1] + (d * (a[1] + b[1])) / k, z]
    }
    for (let i = 0; i < segs.length; i++) for (let k = 0; k < prof.length - 1; k++) {
      const [d0, z0] = prof[k], [d1, z1] = prof[k + 1], n = nn[i], v = z1 - z0
      poly(p, [off(i, d0, z0), off(i + 1, d0, z0), off(i + 1, d1, z1), off(i, d1, z1)], [n[0] * v, n[1] * v, d0 - d1])
    }
    if (ends) for (const [i, s] of [[0, -1], [line.length - 1, 1]]) {
      const u = segs[i ? segs.length - 1 : 0].U
      for (let k = 0; k < prof.length - 1; k++) poly(p, [off(i, 0, prof[k][1]), off(i, ...prof[k]), off(i, ...prof[k + 1]), off(i, 0, prof[k + 1][1])], [u[0] * s, u[1] * s, 0])
    }
  }
  /** The four slopes between rectangles [x0, x1, y0, y1, z], one after the other; `skip` leaves sides out (s, e, n, w). */
  type Ring = [number, number, number, number, number]
  function rings(p: Part, list: Ring[], sx: number, skip = '') {
    const c = (r: Ring): V3[] => [[sx * r[0], r[2], r[4]], [sx * r[1], r[2], r[4]], [sx * r[1], r[3], r[4]], [sx * r[0], r[3], r[4]]]
    const N: [string, V3][] = [['s', [0, -1, 0]], ['e', [sx, 0, 0]], ['n', [0, 1, 0]], ['w', [-sx, 0, 0]]]
    for (let k = 0; k < list.length - 1; k++) {
      const a = c(list[k]), b = c(list[k + 1])
      N.forEach(([name, n], i) => {
        if (skip.includes(name)) return
        const j = (i + 1) % 4
        const dz = list[k + 1][4] - list[k][4], m = (u: V3, v: V3) => ((u[0] + v[0]) / 2) * n[0] + ((u[1] + v[1]) / 2) * n[1], inward = m(a[i], a[j]) - m(b[i], b[j])
        poly(p, [a[i], a[j], b[j], b[i]], [n[0] * dz, n[1] * dz, inward])
      })
    }
  }
  /** A flat roof with sunken courts, all between the same two lines y. */
  function flat(p: Part, sx: number, x0: number, x1: number, y0: number, y1: number, z: number, holes: [number, number][] = [], h0 = y0, h1 = y1, floor = z) {
    const q = (a: number, b: number, c: number, d: number, zz = z) => { if (b - a > 1e-3 && d - c > 1e-3) poly(p, [[sx * a, c, zz], [sx * b, c, zz], [sx * b, d, zz], [sx * a, d, zz]], [0, 0, 1]) }
    if (!holes.length) return q(x0, x1, y0, y1)
    q(x0, x1, y0, h0); q(x0, x1, h1, y1)
    let at = x0
    for (const [a, b] of holes) {
      q(at, a, h0, h1); q(a, b, h0, h1, floor); at = b
      poly(stone, [[sx * a, h0, floor], [sx * b, h0, floor], [sx * b, h0, z], [sx * a, h0, z]], [0, 1, 0])
      poly(stone, [[sx * a, h1, floor], [sx * b, h1, floor], [sx * b, h1, z], [sx * a, h1, z]], [0, -1, 0])
      poly(stone, [[sx * a, h0, floor], [sx * a, h1, floor], [sx * a, h1, z], [sx * a, h0, z]], [sx, 0, 0])
      poly(stone, [[sx * b, h0, floor], [sx * b, h1, floor], [sx * b, h1, z], [sx * b, h0, z]], [-sx, 0, 0])
    }
    q(at, x1, h0, h1)
  }
  /** An upright box with a top; `under` adds its bottom. */
  function box(p: Part, sx: number, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, under = false) {
    rings(p, [[x0, x1, y0, y1, z0], [x0, x1, y0, y1, z1]], sx)
    for (const [z, u] of [[z1, 1], [z0, -1]]) if (u > 0 || under) poly(p, [[sx * x0, y0, z], [sx * x1, y0, z], [sx * x1, y1, z], [sx * x0, y1, z]], [0, 0, u])
  }
  /** A round or many-sided upright body through [radius, z] levels, without top and bottom. */
  function turned(p: Part, x: number, y: number, prof: [number, number][], n: number, m = n, sy = 1, lean: XY = [0, 0]) { // m < n: only the front m faces, for shafts let into a wall
    const c = (r: number, z: number, i: number): V3 => { const t = Math.PI * (m < n ? 1 : 1 / n) + (2 * Math.PI * i) / n; return [x + r * Math.cos(t) + lean[0] * (z - prof[0][1]), y + r * sy * Math.sin(t) + lean[1] * (z - prof[0][1]), z] }
    for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < m; i++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], N = (j: number): V3 => { const t = Math.PI * (m < n ? 1 : 1 / n) + (2 * Math.PI * j) / n; return [Math.cos(t), Math.sin(t) / sy, (r0 - r1) / (Math.abs(z1 - z0) + 0.01)] }
      poly(p, [c(r0, z0, i), c(r0, z0, i + 1), c(r1, z1, i + 1), c(r1, z1, i)], N(i + 0.5), [N(i), N(i + 1), N(i + 1), N(i)])
    }
  }

  // ----- Lettering: strokes in cap heights, drawn as raised bars ----------------
  const GLYPH: Record<string, [number, ...XY[][]]> = {
    P: [0.62, [[0, 0], [0, 1], [0.42, 1], [0.62, 0.86], [0.62, 0.6], [0.42, 0.46], [0, 0.46]]],
    R: [0.66, [[0, 0], [0, 1], [0.42, 1], [0.62, 0.87], [0.62, 0.62], [0.42, 0.48], [0, 0.48]], [[0.36, 0.48], [0.68, 0]]],
    O: [0.8, [[0.24, 0], [0.56, 0], [0.8, 0.24], [0.8, 0.76], [0.56, 1], [0.24, 1], [0, 0.76], [0, 0.24], [0.24, 0]]],
    M: [0.86, [[0, 0], [0, 1], [0.43, 0.25], [0.86, 1], [0.86, 0]]],
    E: [0.55, [[0.55, 0], [0, 0], [0, 1], [0.55, 1]], [[0, 0.5], [0.48, 0.5]]],
    N: [0.7, [[0, 0], [0, 1], [0.7, 0], [0.7, 1]]],
    A: [0.78, [[0, 0], [0.39, 1], [0.78, 0]], [[0.15, 0.32], [0.63, 0.32]]],
    D: [0.7, [[0, 0], [0, 1], [0.42, 1], [0.7, 0.76], [0.7, 0.24], [0.42, 0], [0, 0]]],
    H: [0.7, [[0, 0], [0, 1]], [[0.7, 0], [0.7, 1]], [[0, 0.5], [0.7, 0.5]]],
    U: [0.7, [[0, 1], [0, 0.24], [0.2, 0], [0.5, 0], [0.7, 0.24], [0.7, 1]]],
    T: [0.66, [[0, 1], [0.66, 1]], [[0.33, 1], [0.33, 0]]],
    B: [0.64, [[0, 0], [0, 1], [0.4, 1], [0.58, 0.88], [0.58, 0.66], [0.4, 0.53], [0.62, 0.4], [0.62, 0.14], [0.44, 0], [0, 0]], [[0, 0.53], [0.4, 0.53]]],
    F: [0.52, [[0, 0], [0, 1], [0.52, 1]], [[0, 0.5], [0.45, 0.5]]],
    W: [1, [[0, 1], [0.25, 0], [0.5, 0.9], [0.75, 0], [1, 1]]],
    e: [0.48, [[0, 0.36], [0.48, 0.36], [0.42, 0.64], [0.1, 0.64], [0, 0.36], [0.1, 0.02], [0.46, 0.02]]],
    s: [0.4, [[0.4, 0.64], [0.05, 0.64], [0.05, 0.38], [0.4, 0.3], [0.4, 0.02], [0, 0.02]]],
    t: [0.3, [[0.1, 0.9], [0.1, 0.05], [0.32, 0.02]], [[0, 0.64], [0.32, 0.64]]],
    h: [0.44, [[0, 0], [0, 1]], [[0, 0.55], [0.2, 0.66], [0.44, 0.58], [0.44, 0]]],
    a: [0.44, [[0.03, 0.64], [0.42, 0.64], [0.44, 0]], [[0.44, 0.38], [0.04, 0.32], [0.04, 0.02], [0.44, 0.06]]],
    l: [0.04, [[0.02, 0], [0.02, 1]]],
    0: [0.5, [[0, 0], [0.5, 0], [0.5, 1], [0, 1], [0, 0]]],
    1: [0.25, [[0, 0.75], [0.2, 1], [0.2, 0]]],
    2: [0.5, [[0, 1], [0.5, 1], [0.5, 0.55], [0, 0], [0.5, 0]]],
    3: [0.5, [[0, 1], [0.5, 1], [0.5, 0], [0, 0]], [[0.1, 0.5], [0.5, 0.5]]],
    4: [0.5, [[0.4, 0], [0.4, 1], [0, 0.32], [0.55, 0.32]]],
    5: [0.5, [[0.5, 1], [0, 1], [0, 0.55], [0.5, 0.5], [0.5, 0], [0, 0]]],
    6: [0.5, [[0.5, 1], [0, 0.6], [0, 0], [0.5, 0], [0.5, 0.52], [0, 0.52]]],
    7: [0.5, [[0, 1], [0.5, 1], [0.15, 0]]],
    8: [0.5, [[0, 0], [0.5, 0], [0.5, 1], [0, 1], [0, 0]], [[0, 0.5], [0.5, 0.5]]],
    9: [0.5, [[0, 0], [0.5, 0.4], [0.5, 1], [0, 1], [0, 0.48], [0.5, 0.48]]],
  }
  /** Raised letters of cap height h, centred on s, their open backs on depth d0; `dir` -1 where the wall runs right to left. */
  function letters(p: Part, f: Plane, text: string, s: number, z: number, h: number, d0: number, d1: number, dir = 1, stroke = 0.17, sides = true, gap = 0.3, wide = 1, back = false) {
    const width = [...text].reduce((a, c) => a + GLYPH[c][0] + gap, -gap)
    let u = -width / 2
    const t = stroke / 2
    for (const c of text) {
      const [w, ...lines] = GLYPH[c]
      for (const line of lines) for (let i = 0; i < line.length - 1; i++) {
        const [a, b] = [line[i], line[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), e: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
        const q = (k: number, m: number, d: number) => { const g = k ? b : a, x = g[0] + e[0] * t * 0.8 * (k ? 1 : -1) - e[1] * m * t, y = g[1] + e[1] * t * 0.8 * (k ? 1 : -1) + e[0] * m * t; return f.P(s + dir * (u + x) * h * wide, z + y * h, d) }
        poly(p, [q(0, -1, d1), q(1, -1, d1), q(1, 1, d1), q(0, 1, d1)], f.N)
        if (back) poly(p, [q(0, -1, d0), q(1, -1, d0), q(1, 1, d0), q(0, 1, d0)], flip(f.N)) // the free-standing name over the canopy
        if (sides) for (const m of [-1, 1]) {
          const n: V3 = [f.U[0] * dir * -e[1] * m, f.U[1] * dir * -e[1] * m, e[0] * m]
          poly(p, [q(0, m, d0), q(1, m, d0), q(1, m, d1), q(0, m, d1)], n)
        }
        if (sides) for (const k of [0, 1]) { // the strokes' ends
          const m = k ? 1 : -1
          poly(p, [q(k, -1, d0), q(k, 1, d0), q(k, 1, d1), q(k, -1, d1)], [f.U[0] * dir * e[0] * m, f.U[1] * dir * e[0] * m, e[1] * m])
        }
      }
      u += w + gap
    }
  }
  /** The red and white DB sign, a box standing at depth d0..d1. */
  function db(f: Plane, s: number, z: number, h: number, d0: number, d1: number, dir: number) {
    const w = h * 1.42
    f.block(tile, s - w / 2, s + w / 2, z, z + h, d0, d1)
    f.block(white, s - w / 2 + 0.12, s + w / 2 - 0.12, z + 0.12, z + h - 0.12, d1, d1 + 0.07)
    poly(tile, [f.P(s - w / 2, z, d0), f.P(s + w / 2, z, d0), f.P(s + w / 2, z + h, d0), f.P(s - w / 2, z + h, d0)], flip(f.N))
    if (detail) letters(tile, f, 'DB', s, z + h * 0.24, h * 0.52, d1 + 0.07, d1 + 0.13, dir, 0.2, false)
  }
  /** A station clock with hands. */
  function clock(f: Plane, s: number, z: number, r: number, d: number) {
    const n = detail ? 16 : 8, c = (k: number, rr: number, dd: number) => f.P(s + rr * Math.cos((2 * Math.PI * k) / n), z + rr * Math.sin((2 * Math.PI * k) / n), dd)
    const o = r * 1.18
    for (let k = 0; k < n; k++) {
      const m = (2 * Math.PI * (k + 0.5)) / n, out: V3 = [f.U[0] * Math.cos(m), f.U[1] * Math.cos(m), Math.sin(m)]
      poly(steel, [c(k, r, d + 0.16), c(k + 1, r, d + 0.16), c(k + 1, o, d + 0.16), c(k, o, d + 0.16)], f.N)
      if (detail) poly(steel, [c(k, o, d), c(k + 1, o, d), c(k + 1, o, d + 0.16), c(k, o, d + 0.16)], out)
      if (detail) poly(steel, [c(k, r, d + 0.06), c(k + 1, r, d + 0.06), c(k + 1, r, d + 0.16), c(k, r, d + 0.16)], flip(out))
    }
    poly(white, range(n).map((k) => c(k, r, d + 0.06)), f.N)
    if (detail) {
      f.block(steel, s - 0.045, s + 0.045, z - 0.1, z + r * 0.85, d + 0.06, d + 0.13)
      poly(steel, [f.P(s, z - 0.06, d + 0.125), f.P(s, z + 0.06, d + 0.125), f.P(s + r * 0.5, z + r * 0.32, d + 0.125), f.P(s + r * 0.53, z + r * 0.25, d + 0.125)], f.N)
    }
  }
  /** A standing stone figure in front of depth d. */
  function figure(f: Plane, s: number, z: number, h: number, d: number, wide = 1, lean = 0, half = false) { // `half`: the front half only, on a wall facing the square
    const [x, y] = f.P(s, 0, d), k = (h / 2.3) * wide, prof = ((half ? [[0.34, 0], [0.42, 0.5], [0.33, 0.61], [0.5, 0.77], [0.14, 0.84], [0.24, 0.88], [0.21, 0.97], [0, 1]] : [[0.36, 0], [0.5, 0.77], [0.14, 0.84], [0.24, 0.88], [0.21, 0.97], [0, 1]]) as XY[]).map(([r, u]): XY => [r * k, z + h * u])
    turned(stone, x, y, prof, half ? 6 : 4, half ? 3 : 4, half ? 0.85 : 0.6, [f.U[0] * lean, f.U[1] * lean])
  }

  // ===== The six train sheds ====================================================
  const HALF = 22.15, NORTH = 143.1, BACK = -62.4, RIDGES = [-110.75, -66.45, -22.15, 22.15, 66.45, 110.75]
  /** Half the cross-section, valley to ridge: [offset from the ridge, height], from the elevation model. */
  const SHED: [number, number][] = detail
    ? [[22.15, 18.8], [20.5, 19.1], [18, 19.9], [16, 20.8], [14.1, 21.6], [10, 22.75], [6, 24.05], [2.5, 24.9], [0, 25.1]]
    : [[22.15, 18.8], [18, 19.9], [14.1, 21.6], [10, 22.75], [0, 25.1]]
  const PROFILE: [number, number][] = [...SHED.map(([o, z]): [number, number] => [-o, z]), ...[...SHED].reverse().slice(1)]
  const roofAt = (o: number) => {
    const a = Math.min(HALF, Math.abs(o))
    for (let k = 0; k < SHED.length - 1; k++) if (a <= SHED[k][0] && a >= SHED[k + 1][0]) return SHED[k][1] + ((SHED[k + 1][1] - SHED[k][1]) * (SHED[k][0] - a)) / (SHED[k][0] - SHED[k + 1][0])
    return 18.8
  }
  const SKY0 = -50.8, SKY1 = 110.6, TRUSS = 20.25
  const trusses = range(9).map((i) => 132.1 - i * TRUSS)
  const END = detail ? NORTH : NORTH - 0.6
  for (const xr of RIDGES) {
    const lit = Math.abs(xr) > 100 ? 10 : 14.1
    const nrm = (k: number): V3 => { const a = PROFILE[Math.max(0, k - 1)], b = PROFILE[Math.min(PROFILE.length - 1, k + 1)]; return k === 0 || k === PROFILE.length - 1 ? [0, 0, 1] : [a[1] - b[1], 0, b[0] - a[0]] }
    for (let k = 0; k < PROFILE.length - 1; k++) {
      const [o0, z0] = PROFILE[k], [o1, z1] = PROFILE[k + 1], n0 = nrm(k), n1 = nrm(k + 1)
      const sky = Math.max(Math.abs(o0), Math.abs(o1)) <= lit + 0.01
      for (const [y0, y1, p] of (sky ? [[BACK, SKY0, steel], [SKY0, SKY1, glass], [SKY1, END, steel]] : [[BACK, END, steel]]) as [number, number, Part][]) {
        const q: V3[] = [[xr + o0, y0, z0], [xr + o1, y0, z1], [xr + o1, y1, z1], [xr + o0, y1, z0]]
        poly(p, q, [0, 0, 1], [n0, n1, n1, n0])
      }
      // the ceiling, seen through the open north end
      poly(steel, [[xr + o0, BACK, z0], [xr + o1, BACK, z1], [xr + o1, END, z1], [xr + o0, END, z0]], [0, 0, -1], [n0, n1, n1, n0].map(flip))
    }
    // the ventilation ridge
    rings(steel, [[xr - 1.1, xr + 1.1, SKY0, SKY1 + 26, roofAt(1.1) + 0.01], [xr - 1.1, xr + 1.1, SKY0, SKY1 + 26, 25.7]], 1, 'ns')
    poly(steel, [[xr - 1.1, SKY0, 25.7], [xr, SKY0, 26.15], [xr, SKY1 + 26, 26.15], [xr - 1.1, SKY1 + 26, 25.7]], [-0.3, 0, 1])
    poly(steel, [[xr + 1.1, SKY0, 25.7], [xr, SKY0, 26.15], [xr, SKY1 + 26, 26.15], [xr + 1.1, SKY1 + 26, 25.7]], [0.3, 0, 1])
    for (const [y, n] of [[SKY0, -1], [SKY1 + 26, 1]]) for (const s of [-1.1, 1.1]) poly(steel, [[xr + s, y, roofAt(1.1)], [xr, y, 25.1], [xr, y, 26.15], [xr + s, y, 25.7]], [0, n, 0])
    if (detail) {
      // ribs over the rooflights, and the trusses under the first bays
      const inside = PROFILE.map((q, k) => ({ q, k })).filter(({ q }) => Math.abs(q[0]) <= lit + 0.01)
      for (let y = SKY0 + 40.35; y < SKY1 - 5; y += 40.35) for (let i = 0; i < inside.length - 1; i++) {
        const [o0, z0] = inside[i].q, [o1, z1] = inside[i + 1].q, h = 0.07
        poly(steel, [[xr + o0, y - 0.18, z0 + h], [xr + o1, y - 0.18, z1 + h], [xr + o1, y + 0.18, z1 + h], [xr + o0, y + 0.18, z0 + h]], [0, 0, 1])
      }
      for (const y of trusses.slice(0, 1)) {
        const N = 6, a = range(N + 1).map((i): [number, number] => { const t = (Math.PI * i) / N; return [xr - 20.9 * Math.cos(t), i % N ? 1.6 + 20.4 * Math.sin(t) : 0] })
        for (let i = 0; i < N; i++) {
          const [x0, z0] = a[i], [x1, z1] = a[i + 1], up = 1
          for (const s of [-1, 1]) poly(steel, [[x0, y + 0.25 * s, z0], [x1, y + 0.25 * s, z1], [x1, y + 0.25 * s, z1 + up], [x0, y + 0.25 * s, z0 + up]], [0, s, 0])
          poly(steel, [[x0, y - 0.25, z0], [x1, y - 0.25, z1], [x1, y + 0.25, z1], [x0, y + 0.25, z0]], [xr - (x0 + x1) / 2, 0, -(z0 + z1) / 2])
          if (i === 0 || i === N - 1) { const x = i ? x1 : x0; poly(steel, [[x, y - 0.25, 0], [x, y + 0.25, 0], [x, y + 0.25, up], [x, y - 0.25, up]], [x - xr, 0, 0]) }
          poly(steel, [[x0, y - 0.25, z0 + up], [x1, y - 0.25, z1 + up], [x1, y + 0.25, z1 + up], [x0, y + 0.25, z0 + up]], [(x0 + x1) / 2 - xr, 0, (z0 + z1) / 2])
        }
      }
    }
  }
  // the columns under the valleys
  if (detail) for (const v of [-88.65, -44.3, 0, 44.3, 88.65]) for (const y of trusses.slice(0, 1))
    rings(steel, [[v - 0.5, v + 0.5, y - 0.5, y + 0.5, 0], [v - 0.6, v + 0.6, y - 0.5, y + 0.5, 9], [v - 2.4, v + 2.4, y - 0.5, y + 0.5, 18.75], [v, v, y, y, 18.76]], 1)
  // the back wall toward the concourse, and the step up to its roof
  {
    const f = plane([-133, BACK], [133, BACK], [0, 1])
    f.face(stone, -0.4, 266.4, 19.2, 26.3)
    wall(f, steel, 0, 266, 0, 19.2, RIDGES.map((x) => ({ s: x + 133, w: 24, ops: [{ z0: 4.5, z1: 19, rise: 9, n: 6, v: 1, h: 0, dep: 0.6, bar: 0.4 }] })).filter(() => detail))
  }

  // The north screens: a steel frame with an arch cut in it, glazed above the transom.
  {
    const R = 21.35, ZC = 1.3, T0 = 10.3, T1 = 11.2, n = detail ? 12 : 8, Y0 = NORTH - 0.6, Y1 = NORTH + 0.7, YE = detail ? Y1 + 0.25 : Y1, YR = detail ? Y1 + 0.12 : Y1
    const f = plane([-133, Y1], [133, Y1], [0, 1])
    let track = 2
    for (const xr of RIDGES) {
      const pts = range(n + 1).map((i): [number, number] => { const t = Math.PI * (1 - i / n); return [R * Math.cos(t), ZC + R * Math.sin(t)] })
      const up = detail ? 0.45 : 0.2, top = (o: number) => roofAt(o) + up
      const at = (o: number, z: number, y: number): V3 => [xr + o, y, z]
      const strips: [XY, XY][] = pts.slice(1).map((b, i) => [pts[i], b])
      for (const [y, s] of [[Y1, 1], [Y0, -1]]) {
        for (const [[o0, z0], [o1, z1]] of strips) poly(steel, [at(o0, z0, y), at(o1, z1, y), at(o1, top(o1), y), at(o0, top(o0), y)], [0, s, 0])
        for (const s2 of [-1, 1]) poly(steel, [at(s2 * HALF, 0, y), at(s2 * R, 0, y), at(s2 * R, top(R), y), at(s2 * HALF, top(HALF), y)], [0, s, 0])
      }
      for (const [[o0, z0], [o1, z1]] of strips) {
        const m0: V3 = [-o0, 0, ZC - z0], m1: V3 = [-o1, 0, ZC - z1]
        poly(steel, [at(o0, z0, Y0), at(o1, z1, Y0), at(o1, z1, YR), at(o0, z0, YR)], [-(o0 + o1), 0, -1], [m0, m1, m1, m0])
      }
      for (const s2 of [-1, 1]) poly(steel, [at(s2 * R, 0, Y0), at(s2 * R, 0, Y1), at(s2 * R, ZC, Y1), at(s2 * R, ZC, Y0)], [-s2, 0, 0])
      if (Math.abs(xr) > 100) { const s = Math.sign(xr), o = s * HALF, z = top(HALF); poly(steel, [at(o, 0, Y0), at(o, 0, Y1), at(o, z, Y1), at(o, z, Y0)], [s, 0, 0]); if (detail) poly(steel, [at(o, z - 0.8, Y1), at(o, z - 0.8, YE), at(o, z, YE), at(o, z, Y1)], [s, 0, 0]) } // the outer ends
      const edge = [-HALF, ...pts.map(([o]) => o), HALF]
      for (let k = 0; k < edge.length - 1; k++) { // the top follows the front's own corners
        const o0 = edge[k], o1 = edge[k + 1], z0 = roofAt(o0), z1 = roofAt(o1)
        poly(steel, [at(o0, z0 + up, Y0), at(o1, z1 + up, Y0), at(o1, z1 + up, YE), at(o0, z0 + up, YE)], [0, 0, 1])
        if (detail) { // the gutter's edge
          poly(steel, [at(o0, z0 - 0.35, Y1 + 0.25), at(o1, z1 - 0.35, Y1 + 0.25), at(o1, z1 + 0.45, Y1 + 0.25), at(o0, z0 + 0.45, Y1 + 0.25)], [0, 1, 0])
          poly(steel, [at(o0, z0 - 0.35, Y1), at(o1, z1 - 0.35, Y1), at(o1, z1 - 0.35, Y1 + 0.25), at(o0, z0 - 0.35, Y1 + 0.25)], [0, 0, -1])
        }
      }
      if (detail) for (const [[o0, z0], [o1, z1]] of strips) { // the arch's raised rim
        const k = (R + 0.9) / R, q = (o: number, z: number, m: number): [number, number] => [o * m, ZC + (z - ZC) * m]
        const lim = ([o, z]: [number, number]): [number, number] => [Math.max(-HALF, Math.min(HALF, o)), z], a0 = lim(q(o0, z0, k)), a1 = lim(q(o1, z1, k))
        poly(steel, [at(o0, z0, Y1 + 0.12), at(o1, z1, Y1 + 0.12), at(a1[0], a1[1], Y1 + 0.12), at(a0[0], a0[1], Y1 + 0.12)], [0, 1, 0])
        poly(steel, [at(a0[0], a0[1], Y1), at(a1[0], a1[1], Y1), at(a1[0], a1[1], YR), at(a0[0], a0[1], YR)], [o0 + o1, 0, z0 + z1])
      }
      // glazing
      const yg = NORTH + 0.05, wT = Math.sqrt(R * R - (T1 - ZC) ** 2), arc: [number, number][] = [[-wT, T1], ...pts.filter(([, z]) => z > T1 + 0.2), [wT, T1]]
      for (const [y, s] of [[yg, 1], [yg - 0.12, -1]]) poly(win, arc.map(([o, z]) => at(o, z, y)), [0, s, 0])
      const wB = Math.sqrt(R * R - (T0 - ZC) ** 2)
      box(steel, 1, xr - wB - 0.05, xr + wB + 0.05, Y0 + 0.1, Y1 - 0.1, T0, T1, true)
      for (const o of [-7.4, 7.4]) rings(steel, [[xr + o - 0.35, xr + o + 0.35, Y0 + 0.25, Y1 - 0.25, 0], [xr + o - 0.35, xr + o + 0.35, Y0 + 0.25, Y1 - 0.25, T0]], 1)
      const ground = yg - Y1
      const zt = (o: number) => ZC + Math.sqrt(R * R - o * o)
      if (detail) for (const o of [-14, -10.5, -7, -3.5, 0, 3.5, 7, 10.5, 14]) f.block(steel, xr + o + 133 - 0.09, xr + o + 133 + 0.09, T1, zt(o) - 0.05, ground, ground + 0.15, '', detail ? 'lr' : '')
      if (detail) for (const z of [14.2, 17.2, 20.2]) { const w = Math.sqrt(R * R - (z + 0.1 - ZC) ** 2); f.block(steel, xr + 133 - w, xr + 133 + w, z - 0.09, z + 0.09, ground, ground + 0.13, 'tb', '') }
      // the track numbers: 1 on the west aisle, 26 on the east one
      if (detail) for (const o of [-14.6, -4.6, 4.6, 14.6]) { sign(xr + o, String(track)); track++ }
    }
    function sign(x: number, text: string, z = 11.5) {
      const g = NORTH + 0.05 - Y1
      f.block(steel, x + 133 - 1, x + 133 + 1, z, z + 1.5, g, g + 0.35, 'tb')
      letters(white, f, text, x + 133, z + 0.25, 1, g + 0.35, g + 0.42, -1, 0.17, false)
    }
    for (const sx of [-1, 1]) aisle(sx)
    /** The low arch of a side aisle beside the outer hall. */
    function aisle(sx: number) {
      const c = 140.1, a = 6.1, spring = 3.4, rise = 8, m = detail ? 12 : 6, q = (x: number, z: number, y: number): V3 => [sx * x, y, z]
      const pts = range(m + 1).map((i): [number, number] => { const t = Math.PI * (1 - i / m); return [c + a * Math.cos(t), spring + rise * Math.sin(t)] }), top = (x: number) => 14.6 - ((x - 132.9) / 14.6) * 1.1 + (detail ? 0.3 : 0)
      for (const [y, s] of [[Y1, 1], [Y0, -1]]) {
        for (let i = 0; i < m; i++) poly(steel, [q(...pts[i], y), q(...pts[i + 1], y), q(pts[i + 1][0], top(pts[i + 1][0]), y), q(pts[i][0], top(pts[i][0]), y)], [0, s, 0])
        poly(steel, [q(132.9, 0, y), q(c - a, 0, y), q(c - a, top(c - a), y), q(132.9, top(132.9), y)], [0, s, 0])
        poly(steel, [q(147.5, 0, y), q(c + a, 0, y), q(c + a, top(c + a), y), q(147.5, top(147.5), y)], [0, s, 0])
      }
      for (let i = 0; i < m; i++) poly(steel, [q(...pts[i], Y0), q(...pts[i + 1], Y0), q(...pts[i + 1], Y1), q(...pts[i], Y1)], [sx * (c - (pts[i][0] + pts[i + 1][0]) / 2), 0, spring - pts[i][1] - 0.1])
      for (const s of [-1, 1]) poly(steel, [q(c + s * a, 0, Y0), q(c + s * a, 0, Y1), q(c + s * a, spring, Y1), q(c + s * a, spring, Y0)], [-sx * s, 0, 0])
      poly(steel, [q(132.9, top(132.9), Y0), q(147.5, top(147.5), Y0), q(147.5, top(147.5), Y1), q(132.9, top(132.9), Y1)], [0, 0, 1])
      poly(steel, [q(147.5, 0, Y0), q(147.5, 0, Y1), q(147.5, top(147.5), Y1), q(147.5, top(147.5), Y0)], [sx, 0, 0])
      const zt = 9, w = a * Math.sqrt(1 - ((zt - spring) / rise) ** 2), arc: [number, number][] = [[c - w, zt], ...pts.filter(([, z]) => z > zt + 0.1), [c + w, zt]]
      for (const [y, s] of [[NORTH + 0.05, 1], [NORTH - 0.07, -1]]) poly(win, arc.map(([x, z]) => q(x, z, y)), [0, s, 0])
      box(steel, sx, c - w - 0.5, c + w + 0.5, NORTH - 0.3, NORTH + 0.4, zt - 0.6, zt, true)
      if (detail) sign(sx * c, sx < 0 ? '1' : '26', 9.3)
    }
  }

  // ===== Everything that comes twice, west and east =============================
  for (const sx of [-1, 1]) {
    const P = (x: number, y: number, z: number): V3 => [sx * x, y, z]
    const W = (a: XY, b: XY, out: XY) => plane([sx * a[0], a[1]], [sx * b[0], b[1]], [sx * out[0], out[1]])
    const M = (line: XY[]): XY[] => line.map(([x, y]) => [sx * x, y])

    // ----- The outer hall's glazed wall with its four shallow arches -------------
    {
      const f = W([132.9, -37], [132.9, Y_END()], [1, 0]), arches = [-9.9, 30.6, 71.1, 111.6], half = 13, rise = 2.4, N = detail ? 8 : 3
      const eave = (s: number) => { const y = s - 37; for (const c of arches) if (Math.abs(y - c) < half) return 18.9 + rise * (1 - ((y - c) / half) ** 2); return 18.9 }
      const over = detail ? 0.3 : 0, low = detail ? 0 : 0.55 // the fascia stands out only in the detail model
      /** How deep behind the wall the shed's own roof reaches height z. */
      const meet = (z: number) => { let o = HALF; while (o > 10 && roofAt(o) < z) o -= 0.05; return o - HALF + 0.05 }
      const cuts = [0, ...arches.flatMap((c) => range(N + 1).map((i) => c - half + (2 * half * i) / N + 37)), f.L]
      for (let i = 0; i < cuts.length - 1; i++) {
        const a = cuts[i], b = cuts[i + 1], za = eave(a + 1e-6), zb = eave(b - 1e-6)
        poly(win, [f.P(a, 14.3), f.P(b, 14.3), f.P(b, zb - low), f.P(a, za - low)], f.N)
        poly(win, [f.P(a, 14.1, -0.08), f.P(b, 14.1, -0.08), f.P(b, zb, -0.08), f.P(a, za, -0.08)], flip(f.N))
        poly(steel, [f.P(a, za - 0.55, over), f.P(b, zb - 0.55, over), f.P(b, zb + 0.1, over), f.P(a, za + 0.1, over)], f.N)
        if (detail) poly(steel, [f.P(a, za - 0.55, 0), f.P(b, zb - 0.55, 0), f.P(b, zb - 0.55, 0.3), f.P(a, za - 0.55, 0.3)], [0, 0, -1])
        poly(steel, [f.P(a, za + 0.1, over), f.P(b, zb + 0.1, over), f.P(b, zb + 0.1, meet(zb + 0.1)), f.P(a, za + 0.1, meet(za + 0.1))], [0, 0, 1])
      }
      if (detail) poly(steel, [f.P(f.L, 18.35, 0), f.P(f.L, 18.35, 0.3), f.P(f.L, 19, 0.3), f.P(f.L, 19, 0)], [0, 1, 0])
      if (detail) f.block(steel, 0, f.L, 16.9, 17.1, 0, 0.12, 'tb', 'r')
    }
    // ----- The side aisle ---------------------------------------------------------
    {
      const f = W([147.1, -37], [147.1, NORTH - 0.6], [1, 0]), top = 13.1
      poly(steel, [P(132.9, -37, 14.5), P(147.7, -37, 13.4), P(147.7, NORTH, 13.4), P(132.9, NORTH, 14.5)], [0, 0, 1])
      poly(steel, [P(132.9, -37, 14.2), P(147.1, -37, 13.1), P(147.1, NORTH, 13.1), P(132.9, NORTH, 14.2)], [0, 0, -1])
      f.block(steel, 0, f.L, 12.7, 13.4, 0, 0.6, 'tb')
      const cols: Col[] = [], base: Col[] = [], posts: number[] = []
      for (const c of [-9.9, 30.6, 71.1, 111.6]) for (const [a, b] of [[-20.25, -8.2], [-8.2, 0], [0, 8.2], [8.2, 20.25]]) {
        const s0 = c + a + 37, s1 = Math.min(f.L, c + b + 37)
        posts.push(s0)
        cols.push({ s: (s0 + s1) / 2, w: s1 - s0 - 1.3, ops: [{ z0: 5.6, z1: 12.1, dep: 0.45, v: 2, h: 2, bar: 0.24 }] })
        const w = s1 - s0
        if (detail) for (const k of [0.5]) base.push({ s: s0 + w * k, w: w > 9 ? 4.2 : 2.4, ops: [{ z0: c > 100 ? 2.1 : 1.6, z1: 3.7, v: 1, h: 0 }] })
      }
      wall(f, steel, 0, f.L, 4.9, top, cols)
      poly(steel, [f.P(0, 0, -0.5), f.P(f.L, 0, -0.5), f.P(f.L, top, -0.5), f.P(0, top, -0.5)], flip(f.N))
      wall(f, stone, 0, f.L, 0, 4.5, base, 0.25)
      band(stone, [f.P(0, 0).slice(0, 2) as XY, f.P(f.L, 0).slice(0, 2) as XY], [sx, 0], [[0.25, 4.5], [0.45, 4.6], [0.45, 4.9], [0, 4.9]])
      if (detail) for (const s of posts) if (s > 0.5) f.block(steel, s - 0.4, s + 0.4, 4.9, 12.7, 0, 0.35, '')
      if (detail) {
        // the railing along the eave
        const g = W([147.4, -36.6], [147.4, NORTH - 0.6], [1, 0])
        g.block(steel, 0, g.L, 14.35, 14.47, -0.06, 0.06); 
        for (let s = 0.1; s < g.L; s += 20.2) box(steel, sx, 147.34, 147.46, -36.6 + s - 0.06, -36.6 + s + 0.06, 13.3, 14.4)
        for (const [d, a, b] of [[g, 0, g.L]] as [Plane, number, number][]) { d.face(steel, a, b, 14.35, 14.47, -0.06) }
      }
    }

    // ----- The wings --------------------------------------------------------------
    const CORNICE: [number, number][] = detail
      ? [[0, 15.4], [0.22, 15.45], [0.22, 15.85], [0.4, 15.95], [0.75, 16.25], [0.75, 16.55], [0.2, 16.65], [0.2, 17.35], [0, 17.35]]
      : [[0, 15.5], [0.7, 16.3], [0.2, 16.65], [0.2, 17.35]]
    /** One window axis of a wing: a row a storey, drawn as one tall recess with a spandrel in the low model. */
    const axis = (s: number, ground = true, tall = false): Col => ({
      s, w: 1.32, ops: [
        ...(ground ? [{ z0: 1.7, z1: 3.8, v: 1, h: 0 }] : []),
        ...(detail ? [...(tall ? [{ z0: 5.6, z1: 11.9, v: 2, h: 5 }] : [{ z0: 5.6, z1: 8.45, v: 1, h: 1 }, { z0: 10.05, z1: 11.95, v: 1, h: 0 }]), { z0: 13.5, z1: 14.95, v: 1, h: 0 }] : [{ z0: 5.6, z1: 14.95 }]),
      ],
    })
    function wing(f: Plane, axes: number[], pilasters: number[], noGround: (s: number) => boolean, tall: (s: number) => boolean) {
      wall(f, stone, 0, f.L, 0, 17.35, axes.map((s) => axis(s, !noGround(s), tall(s))))
      if (!detail) return
      for (const s of pilasters) { f.block(stone, s - 0.5, s + 0.5, 5.5, 15.42, 0, 0.2, ''); }
      f.block(stone, axes[0] < axes[1] ? axes[0] - 0.9 : axes[axes.length - 1] - 0.9, Math.max(axes[0], axes[axes.length - 1]) + 0.9, 12.95, 13.2, 0, 0.18)
    }
    {
      const f = W([85.6, -127.6], [149.4, -127.6], [0, -1]), ax = range(18).map((k) => 2.7 + 3.274 * k)
      wing(f, ax, [...ax.map((s) => s + 1.637)], (s) => s < 9 || (sx > 0 && s > 38.5 && s < 51.5), () => false)
      const g = W([149.4, -127.6], [149.4, -93.3], [1, 0]), gx = range(9).map((k) => 4.6 + 3.32 * k)
      wing(g, gx, [...gx.map((s) => s - 1.66), 32.8], () => false, (s) => s > 17 && s < 25)
      const h = W([149.4, -71.3], [149.4, -37], [1, 0]), hx = gx.map((s) => h.L - s)
      wing(h, hx, [...hx.map((s) => s + 1.66), 1.5], () => false, () => false)
      // the mouldings run round the corner
      const line = M([[85.6, -127.6], [149.4, -127.6]]), side = M([[149.4, -127.6], [149.4, -93.3]])
      const corner = (prof: [number, number][]) => {
        // front and flank share their mitre
        const m = (d: number, z: number) => P(149.4 + d, -127.6 - d, z)
        for (let k = 0; k < prof.length - 1; k++) {
          const [d0, z0] = prof[k], [d1, z1] = prof[k + 1], v = z1 - z0
          poly(stone, [P(85.6, -127.6 - d0, z0), m(d0, z0), m(d1, z1), P(85.6, -127.6 - d1, z1)], [0, -v, d0 - d1])
          poly(stone, [P(149.4 + d0, -93.3, z0), m(d0, z0), m(d1, z1), P(149.4 + d1, -93.3, z1)], [sx * v, 0, d0 - d1])
        }
        // so do the flank and the north end, whose moulding stops at the sheds
        const n = (d: number, z: number) => P(149.4 + d, -37 + d, z)
        for (let k = 0; k < prof.length - 1; k++) {
          const [d0, z0] = prof[k], [d1, z1] = prof[k + 1], v = z1 - z0
          poly(stone, [P(149.4 + d0, -71.3, z0), n(d0, z0), n(d1, z1), P(149.4 + d1, -71.3, z1)], [sx * v, 0, d0 - d1])
          poly(stone, [P(139.4, -37 + d0, z0), n(d0, z0), n(d1, z1), P(139.4, -37 + d1, z1)], [0, v, d0 - d1])
          poly(stone, [P(139.4, -37, z0), P(139.4, -37 + d0, z0), P(139.4, -37 + d1, z1), P(139.4, -37, z1)], [-sx, 0, 0])
        }
      }
      corner(CORNICE)
      if (detail) corner([[0, 5], [0.3, 5.05], [0.3, 5.35], [0, 5.5]])
      W([139.4, -37], [149.4, -37], [0, 1]).face(stone, 0, 10, 0, 17.35)

      // roofs
      const E = 0.2, z0 = 17.35, zr = 22.4
      const F = -127.6 - E, G = 149.4 + E
// each runs on under the roof of the taller block beside it
            poly(tile, [P(83.6, F, z0), P(G, F, z0), P(144.4, -122.4, zr), P(83.6, -122.4, zr)], [0, -1, 1])
      poly(tile, [P(83.6, -122.4, zr), P(144.4, -122.4, zr), P(139.4, -117.4, 20), P(83.6, -117.4, 20)], [0, 1, 1])
      poly(tile, [P(G, F, z0), P(G, -90.4, z0), P(144.4, -90.4, zr), P(144.4, -122.4, zr)], [sx, 0, 1])
      poly(tile, [P(144.4, -122.4, zr), P(144.4, -90.4, zr), P(139.4, -90.4, 20), P(139.4, -117.4, 20)], [-sx, 0, 1])
      const yh = -37 + E, k = (zr - z0) / (G - 144.4)
      poly(tile, [P(G, -74.2, z0), P(G, yh, z0), P(144.4, yh - 5.2, zr), P(144.4, -74.2, zr)], [sx, 0, 1])
      poly(tile, [P(G, yh, z0), P(139.4, yh, z0), P(139.4, yh - (19.6 - z0) / k, 19.6), P(144.4, yh - 5.2, zr)], [0, 1, 1])
      poly(tile, [P(144.4, -74.2, zr), P(144.4, yh - 5.2, zr), P(139.4, yh - (19.6 - z0) / k, 19.6), P(139.4, -74.2, 19.6)], [-sx, 0, 1])
      // dormers on the flank, one to each axis but the corner's
      for (const y of [...gx.slice(1).map((s) => -127.6 + s), ...hx.slice(1).map((s) => -71.3 + s)]) dormer(y)
      function dormer(y: number) {
        const x = 149.15, zs = z0 + (G - x) * k - 0.05, zw = 19.25, w = 1.12, back = (z: number) => G - (z - z0) / k
        const d = W([x, y - w], [x, y + w], [1, 0])
        if (!detail) plate(d, w, 1.25, { z0: zs + 0.12, z1: 19.05 }, 0.08)
        wall(d, steel, 0, 2 * w, zs, zw, !detail ? [] : [{ s: w, w: 1.25, ops: [{ z0: zs + 0.12 + 0.2 * k, z1: 19.05, dep: 0.2, v: 1, h: 0, bar: 0.1 }] }])
        for (const s of [-1, 1]) poly(steel, [P(x, y + s * w, zs), P(x, y + s * w, zw), P(back(zw), y + s * w, zw)], [0, s, 0])
        const cap: [number, number][] = detail ? [[-1.35, 19.2], [-0.95, 19.75], [-0.35, 20.02], [0.35, 20.02], [0.95, 19.75], [1.35, 19.2]] : [[-1.3, 19.2], [0, 20.1], [1.3, 19.2]]
        const front = x + 0.22
        for (let i = 0; i < cap.length - 1; i++) { const [a, za] = cap[i], [b, zb] = cap[i + 1]; poly(steel, [P(front, y + a, za), P(front, y + b, zb), P(back(zb) - 0.1, y + b, zb), P(back(za) - 0.1, y + a, za)], [0, a + b, 1]) }
        poly(steel, cap.map(([a, z]) => P(front, y + a, z)), [sx, 0, 0])
        if (detail) poly(steel, [P(front, y + cap[0][0], 19.2), P(front, y - cap[0][0], 19.2), P(back(19.2), y - cap[0][0], 19.2), P(back(19.2), y + cap[0][0], 19.2)], [0, 0, -1])
      }
    }
    // The roofs behind the wing: a flat one with two light courts, and a strip beside the sheds.
    flat(steel, sx, 85.6, 139.4, -117.4, -99.6, 20, [[96.4, 107.4], [118, 129]], -117, -109.4, 12.7)
    flat(steel, sx, 134.3, 139.4, -99.6, -91.5, 20) // runs in under the pavilion's tiles
    flat(steel, sx, 134.4, 139.4, -73.2, -62.1, 19.6); flat(steel, sx, 132.9, 139.4, -62.1, -37, 19.6)
    W([132.9, -37], [139.4, -37], [0, 1]).face(steel, 0, 6.5, 0, 13.2); W([132.9, -37], [139.4, -37], [0, 1]).face(stone, 0, 6.5, 13.2, 19.6)
    W([132.9, -62.4], [132.9, -37], [-1, 0]).face(steel, 0, 25.4, 0, 19.6) // closes the sheds' south-west and south-east corners inside
    poly(stone, [P(139.4, -37, 17.3), P(139.4, -37, 19.6), P(139.4, -40, 19.6)], [sx, 0, 0])
    if (detail) {
      box(steel, sx, 87, 92.6, -114, -101.5, 20, 22.3)
      box(steel, sx, 136.3, 138.9, -116, -106, 20, 21)
    }

    // ----- The side pavilion with its great arch ------------------------------------
    {
      const f = W([153.4, -93.3], [153.4, -71.3], [1, 0]), C = 11, top = 18.4
      const arch: Col = { s: C, w: 7.3, ops: [{ z0: 0.05, z1: 3.9, dep: 1.4, v: 3, h: 1, bar: 0.2 }, { z0: 5.3, z1: 9.9, rise: 3.65, n: detail ? 14 : 8, dep: 0.8, v: 0, h: 0 }] }
      const small = (s: number): Col => ({ s, w: 1.25, ops: detail ? [{ z0: 0.05, z1: 3.3, v: 1, h: 2 }, { z0: 5.5, z1: 8, v: 1, h: 2 }, { z0: 9.7, z1: 11.7, v: 1, h: 1 }, { z0: 13.5, z1: 15, v: 1, h: 1 }] : [{ z0: 5.5, z1: 15 }] })
      wall(f, stone, 0, f.L, 0, detail ? 12.6 : top, [{ ...small(2.95), ops: small(2.95).ops.filter((o) => !detail || o.z1 < 12.6) }, arch, { ...small(19.05), ops: small(19.05).ops.filter((o) => !detail || o.z1 < 12.6) }])
      if (detail) wall(f, stone, 0, f.L, 12.6, top, [2.95, 19.05, ...[-3.9, -2.65, -0.62, 0.62, 2.65, 3.9].map((k) => C + k)].map((s, i) => ({ s, w: i < 2 ? 1.25 : 0.72, ops: [{ z0: 13.5, z1: 15, v: i < 2 ? 1 : 0, h: 1 }] })))
      // the two shafts in the arch
      if (detail) for (const k of [-1.55, 1.55]) f.block(stone, C + k - 0.3, C + k + 0.3, 5.3, 9.35, -0.8, -0.25, 't')
      if (detail) {
        for (const k of [-2.6, -0.5, 0.5, 2.6]) f.block(stone, C + k - 0.05, C + k + 0.05, 5.3, Math.abs(k) > 1 ? 8.7 : 9.8, -0.8, -0.7, '')
        for (const z of [6.5, 7.7, 8.9]) f.block(stone, C - 2.6 - (z < 8 ? 0.9 : 0), C + 2.6 + (z < 8 ? 0.9 : 0), z - 0.05, z + 0.05, -0.8, -0.72, 'tb', '')
      }
      // the archivolt
      const n = detail ? 16 : 8, rim = (r: number, i: number, d: number) => { const t = Math.PI * (1 - i / n); return f.P(C + r * Math.cos(t), 6.25 + r * Math.sin(t), d) }
      for (let i = 0; i < n; i++) {
        const t = Math.PI * (1 - (i + 0.5) / n), o: V3 = [f.U[0] * Math.cos(t), f.U[1] * Math.cos(t), Math.sin(t)]
        poly(stone, [rim(3.68, i, 0.22), rim(3.68, i + 1, 0.22), rim(4.6, i + 1, 0.22), rim(4.6, i, 0.22)], f.N)
        poly(stone, [rim(4.6, i, 0), rim(4.6, i + 1, 0), rim(4.6, i + 1, 0.22), rim(4.6, i, 0.22)], o)
        if (detail) poly(stone, [rim(3.68, i, 0), rim(3.68, i + 1, 0), rim(3.68, i + 1, 0.22), rim(3.68, i, 0.22)], flip(o))
      }
      // the great piers with their figures
      for (const s of [1.15, 5.6, 16.4, 20.85]) {
        if (!detail) { f.block(stone, s - 0.55, s + 0.55, 0, 17.2, 0, 0.45, ''); continue }
        f.block(stone, s - 0.55, s + 0.55, 0, 13.4, 0, 0.45, 't'); f.block(stone, s - 0.55, s + 0.55, 15.9, 17.2, 0, 0.45, 'b')
        if (detail) figure(f, s, 13.4, 2.3, 0.3)
      }
      f.block(stone, C - 0.95, C + 0.95, 11.1, 12.95, 0, 0.14); clock(f, C, 12.05, 0.58, 0.14)
      if (detail) {
        for (const s of [-1.75, 1.75]) f.block(stone, C + s - 0.14, C + s + 0.14, 10.8, 15.7, 0, 0.16)
        for (const s of [2.95, 19.05]) { f.block(stone, s - 0.8, s + 0.8, 12.9, 13.15, 0, 0.26); f.block(stone, s - 0.6, s + 0.6, 12.25, 12.8, 0, 0.24) }
        letters(white, f, 'PROMENADEN', C, 16.3, 0.66, 0, 0.16, sx, 0.2, false, 0.42, 1.18)
      }
      const prof: [number, number][] = detail ? [[0, 17.1], [0.5, 17.3], [0.9, 17.75], [0.9, 18.15], [0.45, 18.4], [0, 18.4]] : [[0, 17.2], [0.9, 18], [0.45, 18.4], [0, 18.4]]
      for (const [a, b, o] of [[[153.4, -93.3], [153.4, -71.3], [1, 0]]] as [XY, XY, XY][]) {
        // round the three free sides, mitred
        const m = (d: number, z: number, s: number) => P(153.4 + d, s < 0 ? -93.3 - d : -71.3 + d, z)
        for (let k = 0; k < prof.length - 1; k++) {
          const [d0, z0] = prof[k], [d1, z1] = prof[k + 1], v = z1 - z0
          poly(stone, [m(d0, z0, -1), m(d0, z0, 1), m(d1, z1, 1), m(d1, z1, -1)], [sx * v, 0, d0 - d1])
          for (const s of [-1, 1]) { const y = s < 0 ? -93.3 : -71.3; poly(stone, [m(d0, z0, s), P(143, y + s * d0, z0), P(143, y + s * d1, z1), m(d1, z1, s)], [0, s * v, d0 - d1]) }
        }
      }
      for (const [y, o] of [[-93.3, -1], [-71.3, 1]]) W([134.3, y], [153.4, y], [0, o]).face(stone, 0, 19.1, 0, 18.4)
      const R = (d: number, z: number): Ring => [134.3, 153.4 - d, -93.3 + d, -71.3 - d, z]
      rings(tile, [R(-0.45, 18.4), R(0.7, 19.6), R(1.7, 21.3), R(2.5, 22.9)], sx, 'w')
      rings(steel, [R(2.5, 22.9), R(2.1, 22.95), R(2.1, 23.2)], sx, 'w')
      rings(tile, [R(2.1, 23.2), R(5.7, 25.6)], sx, 'w')
      const [x0, x1, y0, y1, z] = R(5.7, 25.6)
      // the court inside
      poly(stone, [P(x1, y0, 14), P(x1, y1, 14), P(x1, y1, z), P(x1, y0, z)], [-sx, 0, 0])
      for (const [y, s] of [[y0, 1], [y1, -1]]) poly(stone, [P(x0, y, 14), P(x1, y, 14), P(x1, y, z), P(x0, y, z)], [0, s, 0])
      flat(steel, sx, x0, x1, y0, y1, 14)
    }

    // ----- The canopies along the flank ----------------------------------------------
    {
      const out: XY[] = [[157, -115.5], [157, -99.5], [158.3, -96.6], [159.6, -94.5], [159.6, -70.1], [158.3, -68], [157, -65.1], [157, -37.5]], zb = 4.55, zt = 4.8
      for (let i = 0; i < out.length - 1; i++) {
        const [xa, ya] = out[i], [xb, yb] = out[i + 1], n = Math.max(1, Math.round((yb - ya) / (detail ? 6.64 : 40)))
        for (let j = 0; j < n; j++) {
          const at = (t: number): XY => [xa + (xb - xa) * t, ya + (yb - ya) * t], [x0, y0] = at(j / n), [x1, y1] = at((j + 1) / n)
          const g = (x: number, u: number) => 149.4 + (x - 149.4) * u, zz = (u: number) => zt + 0.25 * (1 - u)
          if (detail && n > 1) {
            const e = 0.25
            poly(glass, [P(g(x0, 0.3), y0 + e, zz(0.3)), P(g(x0, 0.93), y0 + e, zz(0.93)), P(g(x1, 0.93), y1 - e, zz(0.93)), P(g(x1, 0.3), y1 - e, zz(0.3))], [0, 0, 1])
            for (const [u0, u1, a, b] of [[0, 0.3, y0, y1], [0.93, 1, y0, y1], [0.3, 0.93, y0, y0 + e], [0.3, 0.93, y1 - e, y1]]) poly(steel, [P(g(x0, u0), a, zz(u0)), P(g(x0, u1), a, zz(u1)), P(g(x1, u1), b, zz(u1)), P(g(x1, u0), b, zz(u0))], [0, 0, 1])
          } else poly(n > 1 ? glass : steel, [P(149.4, y0, zz(0)), P(x0, y0, zt), P(x1, y1, zt), P(149.4, y1, zz(0))], [0, 0, 1])
        }
        poly(steel, [P(149.4, ya, zb), P(xa, ya, zb), P(xb, yb, zb), P(149.4, yb, zb)], [0, 0, -1])
        poly(steel, [P(xa, ya, zb), P(xb, yb, zb), P(xb, yb, zt), P(xa, ya, zt)], [sx, 0, 0])
      }
      for (const [y, s] of [[-115.5, -1], [-37.5, 1]]) poly(steel, [P(149.4, y, zb), P(157, y, zb), P(157, y, zt), P(149.4, y, zt + 0.25)], [0, s, 0])
      for (const y of detail ? [-114, -104, -92, -82.3, -72.6, -60.6, -50.6, -39.5] : [-114, -82.3, -39.5]) {
        const x = y > -96 && y < -68 ? 158.9 : 156.3
        box(steel, sx, x - 0.13, x + 0.13, y - 0.13, y + 0.13, 0, zb)
        if (detail) { // the curved bracket from the wall
          const w = y > -93 && y < -71 ? 153.4 : 149.4
          for (const s of [-1, 1]) poly(steel, [P(w + 1.1, y + 0.1 * s, 3.9), P(w + 2.8, y + 0.1 * s, zb), P(w, y + 0.1 * s, zb), P(w, y + 0.1 * s, 3.1)], [0, s, 0])
          poly(steel, [P(w, y - 0.1, 3.1), P(w + 1.1, y - 0.1, 3.9), P(w + 1.1, y + 0.1, 3.9), P(w, y + 0.1, 3.1)], [sx, 0, -1])
          poly(steel, [P(w + 1.1, y - 0.1, 3.9), P(w + 2.8, y - 0.1, zb), P(w + 2.8, y + 0.1, zb), P(w + 1.1, y + 0.1, 3.9)], [sx, 0, -1])
        }
      }
      // the DB sign stands on the canopy's edge
      const f = W([159, -93.3], [159, -71.3], [1, 0])
      db(f, 11, 4.8, 1.55, -0.15, 0.15, sx)
    }

    // ===== The entrance hall ========================================================
    hall(sx)
  }
  function Y_END() { return NORTH - 0.6 }

  function hall(sx: number) {
    const C = 68, P = (x: number, y: number, z: number): V3 => [sx * x, y, z]
    const W = (a: XY, b: XY, out: XY) => plane([sx * a[0], a[1]], [sx * b[0], b[1]], [sx * out[0], out[1]])
    const X0 = 50.4, X1 = 85.6, YF = -154.2, YB = -157.6, TOP = 20.2
    // flanks: tall narrow windows in the free part of each side
    for (const [x, o, y0] of [[X0, -1, -135.6], [X1, 1, -127.6]] as [number, number, number][]) {
      const f = W([x, YF], [x, -99.6], [o, 0]), n = o < 0 ? 5 : 8, ys = range(n).map((i) => (o < 0 ? -138.3 : -130.3) - 2.68 * i)
      wall(f, stone, 0, y0 - YF, 0, TOP, ys.map((y) => ({ s: y - YF, w: 1.15, ops: detail ? [{ z0: 6.4, z1: 8.2, v: 1, h: 0 }, { z0: 10, z1: 15.2, v: 1, h: 2 }] : [{ z0: 6.4, z1: 15.2 }] })))
      f.face(stone, y0 - YF, f.L, 16, TOP)
    }
    for (const [a, b] of [[X0, C - 13.1], [C + 13.1, X1]]) W([a, YF], [b, YF], [0, -1]).face(stone, 0, b - a, 0, TOP)
    for (const o of [-1, 1]) W([C + 13.1 * o, YB], [C + 13.1 * o, YF], [o, 0]).face(stone, 0, YF - YB, 0, 21)
    // cornices round the rear block, from the middle section to the wing
    const wrap = (prof: [number, number][], yb: number, p = stone) => {
      const m = (s: number, d: number, z: number) => P(s < 0 ? X0 - d : X1 + d, YF - d, z)
      for (let k = 0; k < prof.length - 1; k++) {
        const [d0, z0] = prof[k], [d1, z1] = prof[k + 1], v = z1 - z0
        for (const s of [-1, 1]) {
          const xi = s < 0 ? C - 13.1 : C + 13.1, xo = s < 0 ? X0 : X1
          poly(p, [m(s, d0, z0), P(xi, YF - d0, z0), P(xi, YF - d1, z1), m(s, d1, z1)], [0, -v, d0 - d1])
          poly(p, [m(s, d0, z0), P(xo + s * d0, yb, z0), P(xo + s * d1, yb, z1), m(s, d1, z1)], [sx * s * v, 0, d0 - d1])
        }
      }
    }
    wrap(detail ? [[0, 15.9], [0.3, 16], [0.7, 16.6], [0.7, 16.9], [0, 17.2]] : [[0, 15.9], [0.7, 16.8], [0, 17.1]], -127)
    wrap(detail ? [[0, 19.5], [0.5, 19.8], [0.5, 20.2], [0.25, 20.3], [-0.2, 20.4]] : [[0, 19.5], [0.5, 20.1], [0.25, 20.3]], -99.6)

    // the tiled roof: a bell with two ledges, then a dome-like curve up to the rooflight
    const R = (d: number, z: number, n = 0): Ring => [X0 + d, X1 - d, YF + d * 0.96, -99.6 - n, z]
    if (detail) {
      rings(tile, [R(-0.25, 20.3), R(0.8, 21.2), R(1.6, 22.4), R(2, 23.6)], sx)
      rings(steel, [R(2, 23.6), R(1.75, 23.65), R(1.75, 23.85)], sx)
      rings(tile, [R(1.75, 23.85), R(2.9, 25.8)], sx)
    } else rings(tile, [R(-0.25, 20.3), R(1.6, 22.4), R(2.9, 25.8)], sx)
    rings(steel, [R(2.9, 25.8), R(2.65, 25.85), R(2.65, 26.05)], sx)
    rings(tile, detail ? [R(2.65, 26.05), R(4, 28.2), R(5.3, 30.2, 2), R(7.2, 32.2, 5), R(9.5, 33.5, 8)] : [R(2.65, 26.05), R(5.3, 30.2, 2), R(9.5, 33.5, 8)], sx)
    {
      const x0 = C - 8.1, x1 = C + 8.1, y0 = YF + 9.12, y1 = -107.6, z = 33.5, zr = 37.4, a = y0 + 8.4, b = y1 - 8.4
      poly(steel, [P(x0, y0, z), P(x0, y1, z), P(C, b, zr), P(C, a, zr)], [-sx, 0, 1]); poly(steel, [P(x1, y0, z), P(x1, y1, z), P(C, b, zr), P(C, a, zr)], [sx, 0, 1])
      poly(steel, [P(x0, y0, z), P(x1, y0, z), P(C, a, zr)], [0, -1, 1]); poly(steel, [P(x0, y1, z), P(x1, y1, z), P(C, b, zr)], [0, 1, 1])
      if (detail) {
        const rod = (a: V3, b: V3, w: number, h: number) => { // a bar lying on the glass
          const l = Math.hypot(b[0] - a[0], b[1] - a[1]), q: V3 = [-(b[1] - a[1]) / l * w, (b[0] - a[0]) / l * w, 0], up = (v: V3, s: number, e: number): V3 => [v[0] + q[0] * s, v[1] + q[1] * s, v[2] + e]
          poly(steel, [up(a, -1, h), up(b, -1, h), up(b, 1, h), up(a, 1, h)], [0, 0, 1])
          for (const s of [-1, 1]) poly(steel, [up(a, s, -0.15), up(b, s, -0.15), up(b, s, h), up(a, s, h)], [q[0] * s, q[1] * s, 0])
        }
        for (const [x, y, t] of [[x0, y0, a], [x1, y0, a], [x0, y1, b], [x1, y1, b]]) rod(P(x, y, z - 0.2), P(C, t, zr), 0.16, 0.16)
        rod(P(C, a, zr), P(C, b, zr), 0.2, 0.18)
        for (let y = a + 4.8; y < b - 1; y += 4.8) for (const x of [x0, x1]) rod(P(x, y, z), P(C, y, zr), 0.08, 0.1)
      }
    }

    // the great front
    const f = W([C - 13.1, YB], [C + 13.1, YB], [0, -1]), M = 13.1, PITCH = 3.71, HALFW = detail ? 8.69 : 9.75, IN = detail ? -0.75 : -0.5, HEAD = detail ? 18.4 : 18.3
    const lights = range(5).flatMap((i) => [-1, 1].map((s) => (i - 2) * PITCH + s * 0.71))
    f.face(stone, 0, M - HALFW, 0, 21); f.face(stone, M + HALFW, 2 * M, 0, 21); f.face(stone, M - HALFW, M + HALFW, HEAD, 21)
    // its ground floor: doors under the canopy
    wall(f, stone, M - HALFW, M + HALFW, 0, 5.2, [-2, -1, 0, 1, 2].map((i) => ({ s: M + i * PITCH, w: Math.abs(i) < 2 ? 2.5 : 1.9, ops: [Math.abs(i) < 2 ? { z0: 0.05, z1: 3.7, dep: 0.8, v: 1, h: 1, bar: 0.18 } : { z0: 1.3, z1: 3.5, v: 1, h: 1 }] })))
    // the frame of the recess
    poly(stone, [f.P(M - HALFW, 5.2, IN), f.P(M + HALFW, 5.2, IN), f.P(M + HALFW, 5.2, 0), f.P(M - HALFW, 5.2, 0)], [0, 0, 1])
    poly(stone, [f.P(M - HALFW, HEAD, IN), f.P(M + HALFW, HEAD, IN), f.P(M + HALFW, HEAD, 0), f.P(M - HALFW, HEAD, 0)], [0, 0, -1])
    for (const s of [-1, 1]) poly(stone, [f.P(M + s * HALFW, 5.2, IN), f.P(M + s * HALFW, 5.2, 0), f.P(M + s * HALFW, HEAD, 0), f.P(M + s * HALFW, HEAD, IN)], [f.U[0] * -s, f.U[1] * -s, 0])
    wall(f, stone, M - HALFW, M + HALFW, 5.2, HEAD, detail ? lights.map((o) => ({
      s: M + o, w: 1.12, ops: [{ z0: 5.7, z1: 7.3, dep: 0.2, v: 1, h: 0, bar: 0.07 }, { z0: Math.abs(o) < 1 ? 10.35 : 7.95, z1: 18.05, dep: 0.2, rise: 0.42, n: 3, v: 1, h: 4, bar: 0.07 }],
    })) : range(5).map((i) => ({ s: M + (i - 2) * PITCH, w: 2.2, ops: [{ z0: i === 2 ? 10.35 : 5.7, z1: 17.8 }] })), IN)
    for (let i = -2.5; i <= 2.5; i++) {
      const s = M + i * PITCH, inner = Math.abs(i) < 2
      if (!detail) { f.block(stone, s - 0.6, s + 0.6, 5.2, HEAD, IN, -0.02, ''); continue }
      // a pier: its shoulders flush with the wall, its shaft before them, a figure under the lintel on its head
      if (inner) f.block(stone, s - 0.585, s + 0.585, 5.2, HEAD, IN, 0, '')
      f.face(stone, s - 0.38, s + 0.38, 5.2, 15.7, 0.35)
      for (const o of [-1, 1]) poly(stone, [f.P(s + o * 0.57, 5.2, 0), f.P(s + o * 0.38, 5.2, 0.35), f.P(s + o * 0.38, 15.7, 0.35), f.P(s + o * 0.57, 15.7, 0)], [f.U[0] * o + f.N[0], f.U[1] * o + f.N[1], 0]) // its moulded edges
      poly(stone, [f.P(s - 0.57, 5.2, 0), f.P(s + 0.57, 5.2, 0), f.P(s + 0.38, 5.2, 0.35), f.P(s - 0.38, 5.2, 0.35)], [0, 0, -1])
      f.block(stone, s - 0.56, s + 0.56, 15.7, 16, 0, 0.65)
      figure(f, s, 16, 2.3, 0, 1.05, 0, true)
      f.block(stone, s - 0.5, s + 0.5, 18.3, 18.6, 0, 0.6)
    }
    if (detail) for (let i = -2; i <= 2; i++) f.block(stone, M + i * PITCH - 0.11, M + i * PITCH + 0.11, i ? 7.95 : 10.35, HEAD, IN, IN + 0.3, 'b') // the thin mullions
    // the clock over the middle
    f.block(stone, M - 1.15, M + 1.15, 7.65, 10.2, IN, -0.06); clock(f, M, 8.95, 0.88, -0.06)
    if (detail) {
      f.block(stone, M - 0.9, M + 0.9, 10.2, 10.45, IN, 0.1)
      for (const s of [-1, 1]) { // the groups: a crowned shield with a figure leaning on it from each side
        const c = M + s * 11.45, half: XY[] = [[0, 5.75], [0.62, 6], [0.95, 6.5], [0.95, 7.35], [0.7, 7.65]], line = [...half, ...half.slice(1).reverse().map(([u, z]): XY => [-u, z])]
        f.block(stone, c - 1.65, c + 1.65, 5.15, 5.75, 0, 0.8)
        f.block(stone, c - 0.85, c + 0.85, 5.75, 7.6, 0, 0.45, 't')
        const at = ([u, z]: XY, k: number, d: number) => f.P(c + u * k, 6.75 + (z - 6.75) * k, d)
        poly(stone, line.map((q) => at(q, 0.8, 0.8)), f.N)
        line.forEach((q, i) => {
          const r = line[(i + 1) % line.length], e: V3 = [f.U[0] * (r[1] - q[1]), f.U[1] * (r[1] - q[1]), q[0] - r[0]]
          poly(stone, [at(q, 1, 0.6), at(r, 1, 0.6), at(r, 0.8, 0.8), at(q, 0.8, 0.8)], [e[0] + f.N[0], e[1] + f.N[1], e[2]])
          poly(stone, [at(q, 1, 0.4), at(r, 1, 0.4), at(r, 1, 0.6), at(q, 1, 0.6)], e)
        })
        poly(stone, line.map((q) => at(q, 1, 0.4)), flip(f.N))
        const [x, y] = f.P(c, 0, 0.35)
        turned(stone, x, y, [[0.5, 7.6], [0.62, 7.95], [0.45, 8.3], [0, 8.5]], 6, 6, 0.6)
        for (const o of [-1, 1]) {
          figure(f, c + o * 1.28, 5.75, 2.7, 0, 1, -o * 0.1, true)
          // the arm laid on the shield
          const a = (u: number, z: number, d: number) => f.P(c + o * u, z, d)
          poly(stone, [a(1.15, 7.65, 0.62), a(0.45, 7.55, 0.62), a(0.45, 7.8, 0.62), a(1.15, 8, 0.62)], f.N)
          poly(stone, [a(1.15, 8, 0.62), a(0.45, 7.8, 0.62), a(0.45, 7.8, 0.3), a(1.15, 8, 0.3)], [0, 0, 1])
          poly(stone, [a(1.15, 7.65, 0.62), a(0.45, 7.55, 0.62), a(0.45, 7.55, 0.3), a(1.15, 7.65, 0.3)], [0, 0, -1])
          poly(stone, [a(1.15, 7.65, 0.3), a(0.45, 7.55, 0.3), a(0.45, 7.8, 0.3), a(1.15, 8, 0.3)], flip(f.N))
          poly(stone, [a(0.45, 7.55, 0.62), a(0.45, 7.8, 0.62), a(0.45, 7.8, 0.3), a(0.45, 7.55, 0.3)], [-f.U[0] * o, -f.U[1] * o, 0])
          poly(stone, [a(1.15, 7.65, 0.62), a(1.15, 8, 0.62), a(1.15, 8, 0.3), a(1.15, 7.65, 0.3)], [f.U[0] * o, f.U[1] * o, 0])
        }
      }
      // the sign of the shopping arcade, on two rails across the piers
      for (const z of [12.05, 12.75]) f.block(steel, M - 5.7, M + 5.7, z - 0.05, z + 0.05, 0.35, 0.5)
      letters(white, f, 'PROMENADEN', M + sx * 0.7, 12.42, 0.6, 0.5, 0.66, sx, 0.2, true, 0.42, 1.18, true)
      letters(white, f, 'HAUPTBAHNHOF', M + sx * 0.7, 11.88, 0.36, 0.5, 0.57, sx, 0.2, false, 0.5, 1.5)
    }
    { // its arch
      const n = detail ? 14 : 6, pt = (t: number, r: number): [number, number] => { const a = Math.PI * (0.985 - 0.8 * t), w = 0.36 * (1 - 0.72 * t); return [-0.5 + (3.95 + r * w) * Math.cos(a), 12.3 + (2.1 + r * w) * Math.sin(a)] }
      const q = (t: number, r: number, d: number) => { const [u, z] = pt(t, r); return f.P(M + sx * u, z, d) }
      for (let i = 0; i < n; i++) {
        const a = i / n, b = (i + 1) / n, am = Math.PI * (0.985 - 0.8 * (a + b) / 2), o: V3 = [Math.cos(am), 0, Math.sin(am)]
        poly(white, [q(a, -1, 0.66), q(b, -1, 0.66), q(b, 1, 0.66), q(a, 1, 0.66)], f.N)
        poly(white, [q(a, 1, 0.4), q(b, 1, 0.4), q(b, 1, 0.66), q(a, 1, 0.66)], o)
        poly(white, [q(a, -1, 0.4), q(b, -1, 0.4), q(b, -1, 0.66), q(a, -1, 0.66)], flip(o))
      }
      for (const [t, o] of [[0, [0, 0, -1]], [1, [sx * 0.55, 0, -0.83]]] as [number, V3][]) poly(white, [q(t, -1, 0.4), q(t, 1, 0.4), q(t, 1, 0.66), q(t, -1, 0.66)], o) // its two ends
    }
    // entablature
    const front: XY[] = [[sx * (C - 13.1), YB], [sx * (C + 13.1), YB]]
    const turn = (prof: [number, number][], x: number, y: number, yb: number, p = stone) => {
      const m = (s: number, d: number, z: number) => P(C + s * (x + d), y - d, z)
      for (let k = 0; k < prof.length - 1; k++) {
        const [d0, z0] = prof[k], [d1, z1] = prof[k + 1], v = z1 - z0
        poly(p, [m(-1, d0, z0), m(1, d0, z0), m(1, d1, z1), m(-1, d1, z1)], [0, -v, d0 - d1])
        for (const s of [-1, 1]) poly(p, [m(s, d0, z0), P(C + s * (x + d0), yb, z0), P(C + s * (x + d1), yb, z1), m(s, d1, z1)], [sx * s * v, 0, d0 - d1])
      }
    }
    turn(detail ? [[0, 19], [0.2, 19.1], [0.2, 19.45], [0.5, 19.55], [0.95, 19.95], [0.95, 20.3], [0.15, 20.4], [0.15, 21], [-1.3, 21]] : [[0, 19.1], [0.9, 19.9], [0.9, 20.3], [0.15, 20.4], [0.15, 21], [-1.3, 21]], 13.1, YB, -152.8)
    // the attic with its five windows, the leaded curve and the tiles behind it
    const YA = -156.6, a = W([C - 12, YA], [C + 12, YA], [0, -1])
    wall(a, stone, 0, 24, 21, 23.7, [-2, -1, 0, 1, 2].map((i) => ({ s: 12 + i * PITCH, w: 1.25, ops: [{ z0: 21.15, z1: 22.4, dep: 0.4, v: 1, h: 1 }] })))
    if (detail) for (let i = -2; i <= 2; i++) a.block(stone, 12 + i * PITCH - 1.07, 12 + i * PITCH + 1.07, 22.65, 22.9, 0, 0.2)
    for (const s of [-1, 1]) W([C + 12 * s, YA], [C + 12 * s, -146], [s, 0]).face(stone, 0, 10.6, 20.5, 23.7)
    turn([[0, 23.3], [0.25, 23.5], [0.5, 23.85], [0.5, 24.2], [0, 24.3]], 12, YA, -147)
    turn(detail ? [[0, 24.3], [-0.15, 25.1], [-0.6, 25.7], [-1.3, 26], [-1.3, 26.3], [-1.6, 26.3]] : [[0, 24.3], [-0.3, 25.4], [-1.3, 26.3], [-1.6, 26.3]], 12, YA, -147, steel)
    turn([[-1.6, 26.3], [-2.2, 27.4], [-3.4, 28.3], [-5, 28.7]], 12, YA, -146, tile)
    poly(tile, [P(C - 7, YA + 5, 28.7), P(C + 7, YA + 5, 28.7), P(C + 7, -146, 28.7), P(C - 7, -146, 28.7)], [0, 0, 1])
    if (detail) for (const o of [-3.45, 0, 3.45]) turned(steel, sx * (C + o), YA + 1.7, [[0.07, 26], [0.05, 31], [0, 31.05]], 5)

    // canopy, its lettering and posts
    {
      const cx0 = 43.6, cx1 = 92, y0 = -164.2, y1 = YB + 0.05, zb = 4.75, zt = 5.1, n = detail ? 7 : 1
      box(steel, sx, cx0, cx1, y0, y1, zb, zt, true)
      if (!detail) for (const [a, b] of [[cx0, C - 13.1], [C + 13.1, cx1]]) box(steel, sx, a, b, y1, -152, zb, zt, true)
      if (detail) for (const [a, b] of [[cx0, X0], [X1, cx1]]) box(steel, sx, a, b, y1, -150, zb, zt, true)
      if (detail) box(steel, sx, X0, C - 13.1, y1, YF, zb, zt, true)
      if (detail) box(steel, sx, C + 13.1, X1, y1, YF, zb, zt, true)
      for (let i = 0; i < n; i++) { const a = cx0 + ((cx1 - cx0) * i) / n + 0.25, b = cx0 + ((cx1 - cx0) * (i + 1)) / n - 0.25; box(glass, sx, a, b, y0 + 0.6, YB - 1, zt, zt + 0.1) }
      for (const x of detail ? [44.6, 52.4, 60.2, 75.8, 83.6, 91] : [44.6, 91]) box(steel, sx, x - 0.13, x + 0.13, y0 + 0.7, y0 + 0.96, 0, zb)
      if (detail) for (const x of [44.6, 91]) box(steel, sx, x - 0.13, x + 0.13, -151, -150.74, 0, zb)
      const g = W([C - 13.1, -163.6], [C + 13.1, -163.6], [0, -1])
      db(g, M - sx * 3.5, zt + 0.1, 1.55, -0.15, 0.15, sx)
      if (detail) {
        const word = sx < 0 ? 'Westhalle' : 'Osthalle'
        g.block(steel, M + sx * 0.6 - 2.5, M + sx * 0.6 + 2.5, zt + 0.1, zt + 0.22, -0.08, 0.08)
        letters(white, g, word, M + sx * 0.6, zt + 0.3, 1, -0.08, 0.1, sx, 0.15, true, 0.27, 1, true)
      }
    }
    // the low lobby between the hall and the wing
    {
      const g = W([X1, -133.8], [93.6, -133.8], [0, -1]), h = W([93.6, -133.8], [93.6, -127.6], [1, 0])
      wall(g, stone, 0, 8, 0, 4.6, [2.2, 5.6].map((s) => ({ s, w: 2, ops: [{ z0: 0.05, z1: 3.3, v: 1, h: 1, dep: 0.5 }] })))
      h.face(stone, 0, h.L, 0, 4.6)
      box(steel, sx, X1, 93.9, -134.1, -127.6, 4.6, 4.95, true)
    }
  }

  // ===== The middle section =======================================================
  {
    const YM = -135.6, bow = (u: number) => YM - 2.2 * (1 - (u / 9.4) ** 2), COLS = [-8.375, -5.025, -1.675, 1.675, 5.025, 8.375], BAYS = [-25, 0, 25]
    const line: XY[] = [[-50.4, YM], ...BAYS.flatMap((c) => [-9.4, ...COLS, 9.4].map((u): XY => [c + u, Math.abs(u) > 9 ? YM : bow(u)])), [50.4, YM]]
    const TOP = 20.6
    for (let i = 0; i < line.length - 1; i++) {
      const a = line[i], b = line[i + 1], f = plane(a, b, [0, -1]), mid = (a[0] + b[0]) / 2, cols: Col[] = []
      const door = { z0: 0.05, z1: 3.1, v: 1, h: 0, dep: 0.5 }, attic = { z0: 17.35, z1: 18.65, v: 1, h: 0 }
      const plain = (x: number): Col => ({ s: Math.abs(x - a[0]), w: 1.2, ops: detail ? [{ z0: 0.9, z1: 3.1, v: 1, h: 0 }, { z0: 6.4, z1: 9, v: 1, h: 1 }, { z0: 10.7, z1: 12.9, v: 1, h: 0 }, attic] : [{ z0: 6.4, z1: 15 }, attic] })
      const frame = (x: number): Col => ({ s: Math.abs(x - a[0]), w: 1.6, ops: [...(detail ? [door] : []), { z0: 7.4, z1: 12, v: 1, h: 2 }, attic] })
      const bay = BAYS.some((c) => Math.abs(mid - c) < 7)
      if (bay) cols.push({ s: f.L / 2, w: 1.95, ops: [...(detail ? [door] : []), { z0: 7.7, z1: 15, v: 2, h: 3 }, attic] })
      else if (f.L > 15) for (const x of [42.9, 45.5, 48.2].map((v) => v * Math.sign(mid))) cols.push(plain(x))
      if (f.L > 15) cols.push(frame(38 * Math.sign(mid)))
      else if (!bay && f.L > 5) cols.push(frame(mid))
      wall(f, stone, 0, f.L, 0, TOP, cols)
      if (detail) for (const c of cols) {
        if (c.w === 1.6) { // the framed windows between the bays, with their crowning ornament
          for (const s of [-1, 1]) f.block(stone, c.s + s * 1.12 - 0.2, c.s + s * 1.12 + 0.2, 6.2, 12.2, 0, 0.3)
          f.block(stone, c.s - 1.5, c.s + 1.5, 12.2, 12.6, 0, 0.45); f.block(stone, c.s - 0.85, c.s + 0.85, 12.6, 13.6, 0, 0.3); f.block(stone, c.s - 0.45, c.s + 0.45, 13.6, 14.4, 0, 0.25)
        }
        if (c.w === 1.95) f.block(stone, c.s - 0.98, c.s + 0.98, 10.9, 11.6, -0.35, -0.15, 'tb', '')
      }
    }
    for (const c of BAYS) for (const u of COLS) { // the giant columns
      const slope = (2 * 2.2 * u) / 9.4 ** 2, l = Math.hypot(1, slope), x = c + u + (slope / l) * 0.42, y = bow(u) - (1 / l) * 0.42
      if (detail) {
        for (const s of [-1, 1]) poly(stone, [[x + 0.5 * s, y, 6.1], [x + 0.43 * s, y, 14.45], [x + 0.43 * s, y + 0.6, 14.45], [x + 0.5 * s, y + 0.6, 6.1]], [s, 0, 0]) // joins the half shaft to the wall
        turned(stone, x, y, [[0.62, 6.1], [0.62, 6.4], [0.5, 6.55], [0.43, 14.3], [0.46, 14.45]], 10, 5, 0.78)
        box(stone, 1, x - 0.66, x + 0.66, y - 0.55, y + 0.5, 14.45, 15.4, true)
        box(stone, 1, x - 0.7, x + 0.7, y - 0.5, y + 0.6, 5.5, 6.1, true)
      } else {
        const q = (dx: number, dy: number, z: number): V3 => [x + dx * 0.42, y + dy, z]
        poly(stone, [q(-1, -0.42, 3.7), q(1, -0.42, 3.7), q(1, -0.42, 15.4), q(-1, -0.42, 15.4)], [0, -1, 0])
        for (const s of [-1, 1]) poly(stone, [q(s, -0.42, 3.7), q(s, 0.6, 3.7), q(s, 0.6, 15.4), q(s, -0.42, 15.4)], [s, 0, 0])
      }
    }
    if (detail) band(stone, line, [0, -1], [[0, 4.9], [0.95, 5], [0.95, 5.5], [0, 5.55]], false)
    band(stone, line, [0, -1], detail ? [[0, 15.4], [0.95, 15.4], [0.95, 16.2], [1.3, 16.5], [1.3, 16.8], [0, 16.95]] : [[0, 15.4], [1, 15.4], [1.1, 16.8], [0, 16.9]], false)
    band(stone, line, [0, -1], detail ? [[0, 19.3], [0.25, 19.4], [0.75, 19.9], [0.75, 20.3], [0.3, 20.4], [0.3, TOP], [0, TOP + 0.02]] : [[0, 19.4], [0.75, 20.2], [0.3, TOP]], false)
    // tiles, then the flat roofs
    for (let i = 0; i < line.length - 1; i++) { const [a, b] = [line[i], line[i + 1]]; const e = (x: number) => Math.abs(x) > 50 ? Math.sign(x) * 52.8 : x; poly(tile, [[e(a[0]), a[1] - 0.3, TOP], [e(b[0]), b[1] - 0.3, TOP], [e(b[0]), -131.8, 24.2], [e(a[0]), -131.8, 24.2]], [0, -1, 1]) }
    const f = plane([-52.8, -131.8], [52.8, -131.8], [0, 1]); f.face(steel, 0, 105.6, 21, 24.2)
    const Z = 22.4
    for (const sx of [-1, 1]) {
      flat(steel, sx, 0, 52.5, -131.8, -99.6, Z, [[14, 36]], -121, -107, 14.5)
      const pyramid = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, r: number) => {
        const c = (x0 + x1) / 2, a: V3 = [sx * c, (y0 + y1) / 2 - r, z1], b: V3 = [sx * c, (y0 + y1) / 2 + r, z1], q = (x: number, y: number): V3 => [sx * x, y, z0]
        poly(glass, [q(x0, y0), q(x1, y0), a], [0, -1, 0.5]); poly(glass, [q(x0, y1), q(x1, y1), b], [0, 1, 0.5])
        poly(glass, [q(x0, y0), q(x0, y1), b, a], [-sx, 0, 0.5]); poly(glass, [q(x1, y0), q(x1, y1), b, a], [sx, 0, 0.5])
      }
      if (detail) box(steel, sx, 18.5, 31.5, -120, -108, 14.5, 15.6); pyramid(18.9, 31.1, -119.6, -108.4, detail ? 15.6 : 14.5, 20.2, 0.05)
      if (detail) box(steel, sx, 40, 49.8, -120.5, -106.3, Z, 23.2); pyramid(40.3, 49.5, -120.2, -106.6, detail ? 23.2 : Z, 25.8, 2.6)
      if (detail) {
        box(steel, sx, 0, 13, -131.7, -121.5, Z, 23.6)
        box(steel, sx, 3, 6, -119, -104, Z, 25); box(steel, sx, 8.5, 11, -119, -104, Z, 24.4)
      }
    }
    // the shallow canopy along its foot
    box(steel, 1, -50.3, 50.3, -140.1, YM + 0.1, 3.6, 3.85, true)
    for (const x of detail ? range(13).map((i) => -48 + 8 * i) : []) box(steel, 1, x - 0.1, x + 0.1, -139.7, -139.5, 0, 3.6)
  }

  // ===== The concourse =============================================================
  {
    const S: [number, number][] = detail
      ? [[-100, 27.6], [-98, 29.4], [-95.2, 31.4], [-92, 32.8], [-88.6, 34.2], [-85.4, 35.2]] : [[-100, 27.6], [-95.2, 31.4], [-92, 32.8], [-85.4, 35.2]]
    const N: [number, number][] = detail
      ? [[-79.6, 35.2], [-76.4, 34.2], [-73, 32.8], [-70, 31.3], [-66, 28.8], [-62.1, 26.2]] : [[-79.6, 35.2], [-73, 32.8], [-68, 30.1], [-62.1, 26.2]]
    const cuts = [-134, -127, -95, -83, -51, -38.2, -6.2, 6.2, 38.2, 51, 83, 95, 127, 134]
    for (const prof of [S, N]) for (let k = 0; k < prof.length - 1; k++) {
      const [y0, z0] = prof[k], [y1, z1] = prof[k + 1]
      const nr = (j: number): V3 => { const a = prof[Math.max(0, j - 1)], b = prof[Math.min(prof.length - 1, j + 1)]; return [0, a[1] - b[1], b[0] - a[0]] }
      const lit = prof === S ? y0 >= -92.1 : y1 <= -72.9
      const q = (x0: number, x1: number, p: Part) => poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], [nr(k), nr(k), nr(k + 1), nr(k + 1)])
      if (!lit) { q(-134, 134, steel); continue }
      for (let i = 0; i < cuts.length - 1; i++) q(cuts[i], cuts[i + 1], i % 2 ? glass : steel)
      if (detail) for (let i = 1; i < cuts.length - 1; i += 2) for (const j of [1]) { // glazing ribs
        const x = cuts[i] + ((cuts[i + 1] - cuts[i]) * j) / 2, h = 0.07
        poly(steel, [[x - 0.12, y0, z0 + h], [x + 0.12, y0, z0 + h], [x + 0.12, y1, z1 + h], [x - 0.12, y1, z1 + h]], [0, 0, 1])
      }
    }
    poly(steel, [[-134, -62.45, 26.2], [134, -62.45, 26.2], [134, -62.1, 26.2], [-134, -62.1, 26.2]], [0, 0, -1])
    // the raised ribs between the roof's bays
    if (detail) for (const x of [-44.6, 0, 44.6]) for (const prof of [S, N]) for (let k = 0; k < prof.length - 1; k++) {
      const [y0, z0] = prof[k], [y1, z1] = prof[k + 1], h = 0.35, w = 0.35
      poly(steel, [[x - w, y0, z0 + h], [x + w, y0, z0 + h], [x + w, y1, z1 + h], [x - w, y1, z1 + h]], [0, 0, 1])
      for (const s of [-1, 1]) poly(steel, [[x + w * s, y0, z0], [x + w * s, y1, z1], [x + w * s, y1, z1 + h], [x + w * s, y0, z0 + h]], [s, 0, 0])
    }
    if (detail) for (const x of [-44.6, 0, 44.6]) for (const [y, z, o] of [[-100, 27.6, -1], [-62.1, 26.2, 1]]) poly(steel, [[x - 0.35, y, z], [x + 0.35, y, z], [x + 0.35, y, z + 0.35], [x - 0.35, y, z + 0.35]], [0, o, 0])
    // the lantern
    box(steel, 1, -127.5, 127.5, -85.4, -79.6, 34.6, 36.4)
    poly(glass, [[-127.5, -85.4, 36.4], [127.5, -85.4, 36.4], [127.5, -82.5, 37.4], [-127.5, -82.5, 37.4]], [0, -0.3, 1])
    poly(glass, [[-127.5, -79.6, 36.4], [127.5, -79.6, 36.4], [127.5, -82.5, 37.4], [-127.5, -82.5, 37.4]], [0, 0.3, 1])
    for (const s of [-1, 1]) poly(steel, [[127.5 * s, -85.4, 36.4], [127.5 * s, -79.6, 36.4], [127.5 * s, -82.5, 37.4]], [s, 0, 0])
    if (detail) for (const [y, o] of [[-85.4, -1], [-79.6, 1]]) { const f = plane([-127, y], [127, y], [0, o]); for (const [a, b] of [[1, 126.6], [127.4, 253]]) f.block(glass, a, b, 35.45, 36.05, 0, 0.07, 'tb') }
    // the roof's ends between the lantern and the gables
    for (const s of [-1, 1]) for (const [y, o] of [[-85.4, -1], [-79.6, 1]]) poly(steel, [[127.4 * s, y, 35.2], [134.4 * s, y, 35.2], [134.4 * s, -82.5, 36.4], [127.4 * s, -82.5, 36.4]], [0, o * 0.4, 1])
    // the clerestory over the wings' roofs
    const f = plane([-133.4, -99.6], [133.4, -99.6], [0, -1])
    const at = [...range(6).map((i) => 91.5 + 7 * i), ...range(6).map((i) => 8 + 7.6 * i)].flatMap((x) => [-x, x])
    wall(f, stone, 0, 266.8, 14, 27.7, at.map((x) => ({ s: x + 133.4, w: 4.6, ops: [{ z0: 22.9, z1: 26.4, v: 1, h: 1 }] })))
    f.block(steel, 0.2, 266.6, 27.2, 27.65, 0, 0.45, 'tb')
    // the gable ends with their rib pattern and raised coping
    for (const s of [-1, 1]) {
      const G = 134.4, all = [...S, [-82.5, 36.4] as [number, number], ...N], up = 0.75
      const edge = all.map(([y, z]): [number, number] => [y, z + up]), O = detail ? G + 0.35 : G
      const pt = (x: number, y: number, z: number): V3 => [s * x, y, z]
      const zAt = (y: number) => { for (let k = 0; k < edge.length - 1; k++) if (y >= edge[k][0] && y <= edge[k + 1][0]) return edge[k][1] + ((edge[k + 1][1] - edge[k][1]) * (y - edge[k][0])) / (edge[k + 1][0] - edge[k][0]); return 27 }
      for (let k = 0; k < edge.length - 1; k++) {
        const [y0, z0] = edge[k], [y1, z1] = edge[k + 1]
        poly(stone, [pt(G, y0, 14), pt(G, y1, 14), pt(G, y1, z1), pt(G, y0, z0)], [s, 0, 0])
        poly(stone, [pt(133.4, y0, 14), pt(133.4, y1, 14), pt(133.4, y1, z1), pt(133.4, y0, z0)], [-s, 0, 0])
        // coping
        poly(stone, [pt(133.4, y0, z0), pt(133.4, y1, z1), pt(O, y1, z1), pt(O, y0, z0)], [0, 0, 1])
        if (detail) poly(stone, [pt(G + 0.35, y0, z0 - 0.7), pt(G + 0.35, y1, z1 - 0.7), pt(G + 0.35, y1, z1), pt(G + 0.35, y0, z0)], [s, 0, 0])
        if (detail) poly(stone, [pt(G, y0, z0 - 0.7), pt(G, y1, z1 - 0.7), pt(G + 0.35, y1, z1 - 0.7), pt(G + 0.35, y0, z0 - 0.7)], [0, 0, -1])
      }
      for (const [y, o] of [[-100, -1], [-62.1, 1]]) poly(stone, [pt(133.4, y, 14), pt(G, y, 14), pt(G, y, zAt(y)), pt(133.4, y, zAt(y))], [0, o, 0])
      if (detail) for (const [y, o] of [[-100, -1], [-62.1, 1]]) poly(stone, [pt(G, y, zAt(y) - 0.7), pt(G + 0.35, y, zAt(y) - 0.7), pt(G + 0.35, y, zAt(y)), pt(G, y, zAt(y))], [0, o, 0])
      const g = plane([s * G, -100], [s * G, -62.1], [s, 0])
      if (detail) for (let y = -98; y < -63; y += 1.52) if (Math.abs(y + 82) > 1.2) g.block(stone, y + 100 - 0.28, y + 100 + 0.28, y > -94.8 && y < -69.8 ? 25.7 : 21, zAt(y) - 0.7, 0, 0.22, 'b')
      g.block(stone, 17.4, 18.6, 14, zAt(-82) - 0.7, 0, detail ? 0.6 : 0.35, 't')
    }
  }
  // ===== The arched porch on the east wing's front (only there) =====================
  {
    const f = plane([125.3, -134], [136.2, -134], [0, -1])
    wall(f, stone, 0, 10.9, 0, 4.9, [2.05, 5.45, 8.85].map((s) => ({ s, w: 2.6, ops: [{ z0: 0.05, z1: 3.75, rise: 1.3, n: detail ? 8 : 5, dep: 1, v: 1, h: 1 }] })))
    for (const [x, o] of [[125.3, -1], [136.2, 1]]) plane([x, -134], [x, -127.6], [o, 0]).face(stone, 0, 6.4, 0, 4.9)
    box(stone, 1, 125, 136.5, -134.3, -127.6, 4.9, 5.25, true)
  }

  return [
    { part: stone, material: STONE }, { part: tile, material: TILE }, { part: steel, material: STEEL },
    { part: win, material: WINDOW }, { part: glass, material: GLASS }, { part: white, material: WHITE },
  ] as { part: Part; material: MaterialSpec }[]
}

for (const detail of [false, true])
  writeModel('Leipzig Hauptbahnhof', 'leipzig-hauptbahnhof', closed(build(detail), detail ? 1536 * 1024 * 0.9665 : 240 * 1024 * 0.995),
    { bearing: 33.77, osm: 'relation/9615718', height: 38 }, detail ? 40000 : 6500, detail ? 'leipzig-hauptbahnhof.detail' : 'leipzig-hauptbahnhof')
