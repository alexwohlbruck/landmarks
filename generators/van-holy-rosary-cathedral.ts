/**
 * Holy Rosary Cathedral (Cathedral of Our Lady of the Holy Rosary; T. E.
 * Julian and H. J. Williams, 1899-1900), Richards and Dunsmuir Streets,
 * Vancouver: procedural, CC0-1.0, no textures.
 *   bun generators/van-holy-rosary-cathedral.ts
 *
 * A French Gothic Revival church of grey-buff Gabriola sandstone in the
 * shape of a Latin cross, under steep zinc roofs laid to look like slate.
 * Its front is the two unequal towers: the tall one, a square buttressed
 * stone stage, an octagonal belfry ringed by gablets and corner pinnacles,
 * and a tall pale metal spire; the short one the same, smaller, rising just
 * over the eaves. Between them the gable with its rose window over the
 * pointed central portal; a portal in each tower's base.
 *
 * Map frame: x east', y north', z up, metres, turned to bearing 44.5 (the
 * downtown grid): +y is the front (Dunsmuir Street side), the tall tower on
 * +x. Anchor: the area centroid of OSM way/241745284, lng -123.1145660,
 * lat 49.2819351. Elevation 0.
 *
 * Evidence
 *  - OSM (ODbL): way/241745284 (Holy Rosary Cathedral, Q1514655, sandstone,
 *    gabled, roof #5a5655), the towers way/1382848996 (tagged 66 m, cone)
 *    and way/1382848997 (cone), the body way/1382848999 (19 m).
 *  - Wikipedia, "Holy Rosary Cathedral (Vancouver)", citing the cathedral's
 *    own architecture page: 161 ft (49 m) long, 104 ft (32 m) wide, 62 ft
 *    (19 m) tall, the taller steeple 217 ft (66 m; see the doubts);
 *    Gabriola sandstone;
 *    re-roofed in zinc 1995-97; the spire's "tin scales".
 *  - City of Vancouver building-footprints-2009 (City 2009 lidar; Contains
 *    information licensed under the Open Government Licence - Vancouver),
 *    bldgid 145583, heights over the base: nave and transept ridges 19.5,
 *    the apse 17.9, the aisles 9.2, the small tower 22.6, the tall tower
 *    35.8 (its belfry; the thin spire is missed).
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - dp1, dp2: dronepicr, "Holy Rosary Cathedral Vancouver
 *      (29785801877).jpg" and "Holy Rosary Kirche Vancouver
 *      (29785810057).jpg", CC BY 2.0 (the front, both towers, belfries).
 *      https://commons.wikimedia.org/wiki/File:Holy_Rosary_Cathedral_Vancouver_(29785801877).jpg
 *      https://commons.wikimedia.org/wiki/File:Holy_Rosary_Kirche_Vancouver_(29785810057).jpg
 *    - gk: Greenknight dv, "Holy Rosary Cathedral, Vancouver 2023a.jpg", CC
 *      BY-SA 4.0 (front and the Richards side from the corner).
 *      https://commons.wikimedia.org/wiki/File:Holy_Rosary_Cathedral,_Vancouver_2023a.jpg
 *    - bz: Bohao Zhao, "Holy Rosary Cathedral - panoramio.jpg", CC BY 3.0
 *      (front and side from a distance: the towers' stages against the
 *      gable).
 *      https://commons.wikimedia.org/wiki/File:Holy_Rosary_Cathedral_-_panoramio.jpg
 *  No lidar point cloud or aerials (Canada); no commercial imagery.
 *
 * Estimated, and doubts:
 *  - The front's widths from dp2 against the 20 m front (OSM): the small
 *    tower 4.3 m, the gable 9.1, the tall tower 6.5. OSM draws the tall
 *    tower 8.7 m wide over part of the nave; the photos don't show that.
 *  - The towers' heights rest on the lidar and the photos, not on the
 *    published 66 m: the City lidar puts the tall tower's top at 66.6 m
 *    above sea level, 35.8 m over its base, and every photo (gk, bz, dp2)
 *    shows the spire's tip at less than twice the height of the stone
 *    stage, whose top is level with the 19.5 m gable. The 217 ft (66 m)
 *    figure looks like the tower's elevation above sea level. Drawn: the
 *    tall tower's stone stage to 20.4, the belfry to 23.6, its gablets to
 *    25.6, the spire to 37.0 (the lidar's 35.8 plus the thin tip it
 *    misses), the cross to 38.4; the short tower's stone to 14.5, belfry
 *    18.4, gablets 20.4, spire 27.0 (the lidar's 22.6 is its belfry; the tip
 *    stands over the tall tower's belfry in gk). Stage ratios read from gk.
 *  - Eaves (nave 12.5, aisles 7.5, apse 11.5) and window sizes estimated
 *    from the photos. The apse and the back have no close photo.
 *  - Colours: sandstone from dp1 and gk (about #a8a393 in sun) lifted to #c2bcad;
 *    the zinc roof #6b6e73; the spires' pale metal #a7adb2.
 *  - Night: windows glow; the front and towers are floodlit.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, circle, onWall, rect, spire, walls, type XY } from './chi-aon-center'

export const BEARING = 44.5
export const ANCHOR = { lng: -123.114566, lat: 49.2819351 }
/** The floor over y = 0 (the map's lowest ground under the footprint, at the apse corner). */
const G = 1.2
const z = (h: number) => G + h

const FRONT = 20.3 // the gable front
const NX0 = -5.5, NX1 = 3.6, NC = (NX0 + NX1) / 2 // the nave at the front, between the towers
const RIDGE = z(19.5), EAVE = z(12.5)

function build() {
  const stone = new Part(), roof = new Part(), metal = new Part(), win = new Part(), trim = new Part(), door = new Part()

  /** A pointed window or door on wall a→b, s0..s1 along it, sill z0, springing zs (equilateral arch). */
  const lancet = (p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, zs: number, out = 0.06) => {
    const { P } = onWall(a, b), w = s1 - s0, n = 4
    p.quad(P(s0, z0, out), P(s1, z0, out), P(s1, zs, out), P(s0, zs, out))
    const L: V3[] = [], R: V3[] = []
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * (Math.PI / 3)
      L.push(P(s1 - w * Math.cos(t), zs + w * Math.sin(t), out))
      R.push(P(s0 + w * Math.cos(t), zs + w * Math.sin(t), out))
    }
    const c = P((s0 + s1) / 2, zs, out)
    for (let i = 0; i < n; i++) { p.tri(c, L[i + 1], L[i]); p.tri(c, R[i], R[i + 1]) }
    return zs + w * Math.sin(Math.PI / 3)
  }
  /** A disc on wall a→b centred at s, height zc. */
  const disc = (p: Part, a: XY, b: XY, s: number, zc: number, r: number, out: number, seg = 16) => {
    const { P } = onWall(a, b)
    for (let k = 0; k < seg; k++) {
      const t0 = (k / seg) * 2 * Math.PI, t1 = ((k + 1) / seg) * 2 * Math.PI
      p.tri(P(s, zc, out), P(s + r * Math.cos(t0), zc + r * Math.sin(t0), out), P(s + r * Math.cos(t1), zc + r * Math.sin(t1), out))
    }
  }
  /** A gabled block, ridge along y (alongY) or x; stone walls and gables, roof slopes. */
  const gabled = (x0: number, y0: number, x1: number, y1: number, eave: number, ridge: number, alongY: boolean, o = 0.4) => {
    block(stone, null, rect(x0, y0, x1, y1), 0, eave, 0)
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
    const k = alongY ? (ridge - eave) / ((x1 - x0) / 2) : (ridge - eave) / ((y1 - y0) / 2)
    if (alongY) {
      roof.quad([x1 + o, y0, eave - o * k], [x1 + o, y1, eave - o * k], [cx, y1, ridge], [cx, y0, ridge])
      roof.quad([x0 - o, y1, eave - o * k], [x0 - o, y0, eave - o * k], [cx, y0, ridge], [cx, y1, ridge])
      stone.tri([x0, y0, eave], [x1, y0, eave], [cx, y0, ridge]); stone.tri([x1, y1, eave], [x0, y1, eave], [cx, y1, ridge])
    } else {
      roof.quad([x0, y0 - o, eave - o * k], [x1, y0 - o, eave - o * k], [x1, cy, ridge], [x0, cy, ridge])
      roof.quad([x1, y1 + o, eave - o * k], [x0, y1 + o, eave - o * k], [x0, cy, ridge], [x1, cy, ridge])
      stone.tri([x0, y1, eave], [x0, y0, eave], [x0, cy, ridge]); stone.tri([x1, y0, eave], [x1, y1, eave], [x1, cy, ridge])
    }
  }

  // ---- the body: nave, aisles, transept, apse -------------------------------------------
  gabled(NX0, -13.2, NX1 + 1.0, FRONT, EAVE, RIDGE, true)
  // the front gable's coping (pale), stopped at the towers
  {
    const t = 0.35, o = 0.5, top = RIDGE + 0.5, y = FRONT + 0.05
    trim.quad([NX0 + 0.2, y, EAVE + o], [NX0 + 0.2 + t * 2, y, EAVE + o], [NC + 0.25, y, top], [NC - 0.25, y, top])
    trim.quad([NX1 + 1.0 - 0.2 - t * 2, y, EAVE + o], [NX1 + 1.0 - 0.2, y, EAVE + o], [NC + 0.25, y, top], [NC - 0.25, y, top])
    // the apex cross, bold
    block(trim, trim, rect(NC - 0.2, FRONT - 0.2, NC + 0.2, FRONT + 0.2), RIDGE, RIDGE + 2.2, 0)
    block(trim, trim, rect(NC - 0.7, FRONT - 0.2, NC + 0.7, FRONT + 0.2), RIDGE + 1.2, RIDGE + 1.6, 0)
  }
  // aisles (lean-to) along both sides
  for (const [x0, x1, s] of [[-9.8, NX0, -1], [NX1 + 1.0, 10.1, 1]] as const) {
    block(stone, null, rect(x0, -2.4, x1, 15.5), 0, z(7.5), 0)
    const xo = s < 0 ? x0 - 0.4 : x1 + 0.4, xi = s < 0 ? x1 : x0
    if (s < 0) roof.quad([xo, 15.5, z(7.2)], [xo, -2.4, z(7.2)], [xi, -2.4, z(10.2)], [xi, 15.5, z(10.2)])
    else roof.quad([xo, -2.4, z(7.2)], [xo, 15.5, z(7.2)], [xi, 15.5, z(10.2)], [xi, -2.4, z(10.2)])
    const a: XY = s < 0 ? [x0, 15.5] : [x1, -2.4], b: XY = s < 0 ? [x0, -2.4] : [x1, 15.5]
    for (let k = 0; k < 4; k++) lancet(win, a, b, 1.6 + k * 4.4, 3.0 + k * 4.4, z(2.0), z(5.0))
    // the clerestory: a small lancet per bay over the aisle roof
    const ca: XY = s < 0 ? [NX0, 15.5] : [NX1 + 1.0, -2.4], cb: XY = s < 0 ? [NX0, -2.4] : [NX1 + 1.0, 15.5]
    for (let k = 0; k < 4; k++) lancet(win, ca, cb, 1.8 + k * 4.4, 2.8 + k * 4.4, z(10.6), z(11.4))
  }
  // the transept, gabled to both ends, with a big traceried window in each end
  gabled(-16.0, -13.2, 15.0, -2.4, EAVE, RIDGE, false)
  for (const [a, b] of [[[-16.0, -2.4], [-16.0, -13.2]], [[15.0, -13.2], [15.0, -2.4]]] as [XY, XY][]) {
    const top = lancet(win, a, b, 3.1, 7.7, z(3.0), z(10.4))
    const { P } = onWall(a, b)
    for (const s of [4.6, 6.2]) trim.quad(P(s - 0.09, z(3.0), 0.1), P(s + 0.09, z(3.0), 0.1), P(s + 0.09, top - 1.6, 0.1), P(s - 0.09, top - 1.6, 0.1))
  }
  // the apse: a half-octagon to the back
  {
    const ring: XY[] = [[-4.9, -13.2], [-4.9, -19.6], [-3.3, -22.8], [0.0, -24.2], [3.3, -22.8], [4.8, -19.6], [4.8, -13.2]]
    const AE = z(11.5), AR = z(17.9)
    for (let i = 0; i < ring.length - 1; i++) {
      const a = ring[i], b = ring[i + 1]
      stone.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], AE], [a[0], a[1], AE])
      if (i > 0 && i < ring.length - 2) lancet(win, a, b, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2 - 0.6, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2 + 0.6, z(3.0), z(8.0))
    }
    const c: V3 = [0, -19.0, AR], o = 0.3
    for (let i = 1; i < ring.length - 2; i++) {
      const a = ring[i], b = ring[i + 1]
      roof.tri([a[0] * 1.05, a[1] - o, AE - o], [b[0] * 1.05, b[1] - o, AE - o], c)
    }
    roof.quad([-4.9 - o, -13.2, AE - o], [-4.9 - o, -19.6, AE - o], c, [0, -13.2, AR])
    roof.quad([4.8 + o, -19.6, AE - o], [4.8 + o, -13.2, AE - o], [0, -13.2, AR], c)
  }

  // ---- the front --------------------------------------------------------------------------
  const fa: XY = [NX1 + 1.0, FRONT], fb: XY = [NX0, FRONT], FW = NX1 + 1.0 - NX0 // s runs from the tall tower to the small
  const fs = (x: number) => NX1 + 1.0 - x
  // the central portal: oak doors under a pointed head, a pale surround, and the rose over it
  lancet(trim, fa, fb, fs(NC) - 1.9, fs(NC) + 1.9, z(0), z(4.2), 0.08)
  lancet(door, fa, fb, fs(NC) - 1.4, fs(NC) + 1.4, z(0), z(3.9), 0.12)
  disc(trim, fa, fb, fs(NC), z(10.0), 2.9, 0.06)
  disc(win, fa, fb, fs(NC), z(10.0), 2.5, 0.1)
  {
    const { P } = onWall(fa, fb), s = fs(NC), zc = z(10.0)
    for (let k = 0; k < 4; k++) {
      const t = (k / 4) * Math.PI, dx = Math.cos(t) * 2.45, dz = Math.sin(t) * 2.45, nx = -Math.sin(t) * 0.09, nz = Math.cos(t) * 0.09
      trim.quad(P(s - dx - nx, zc - dz - nz, 0.14), P(s + dx - nx, zc + dz - nz, 0.14), P(s + dx + nx, zc + dz + nz, 0.14), P(s - dx + nx, zc - dz + nz, 0.14))
    }
    disc(trim, fa, fb, s, zc, 0.6, 0.15, 10)
  }
  lancet(win, fa, fb, fs(NC) - 0.45, fs(NC) + 0.45, z(15.0), z(16.2)) // the lancet in the gable
  void FW

  // ---- towers ---------------------------------------------------------------------------
  type Tower = { x0: number; y0: number; x1: number; y1: number; stage: number; belfry: number; gab: number; tip: number }
  const tower = (t: Tower) => {
    const r = rect(t.x0, t.y0, t.x1, t.y1), cx = (t.x0 + t.x1) / 2, cy = (t.y0 + t.y1) / 2, w = t.x1 - t.x0
    block(stone, stone, r, 0, z(t.stage), 0.3)
    // the parapet band at the stage's top
    block(trim, trim, rect(t.x0 - 0.25, t.y0 - 0.25, t.x1 + 0.25, t.y1 + 0.25), z(t.stage) - 0.8, z(t.stage) - 0.2, 0.15)
    // stepped corner buttresses, set back in two stages
    const bw = Math.min(1.0, w * 0.18), bd = Math.min(1.1, w * 0.2)
    for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
      if (sy < 0 && t.y0 < 16) continue // the back corners meet the aisle roof
      const x = sx < 0 ? t.x0 : t.x1, y = sy < 0 ? t.y0 : t.y1
      block(stone, stone, rect(Math.min(x, x + sx * bd), y - (sy > 0 ? bw : 0) - (sy < 0 ? 0 : 0), Math.max(x, x + sx * bd), y + (sy > 0 ? 0 : bw)), 0, z(t.stage * 0.45), 0.25)
      block(stone, stone, rect(Math.min(x, x + sx * bd * 0.6), y - (sy > 0 ? bw : 0), Math.max(x, x + sx * bd * 0.6), y + (sy > 0 ? 0 : bw)), 0, z(t.stage * 0.8), 0.2)
      block(stone, stone, rect(x - (sx > 0 ? bw : 0), Math.min(y, y + sy * bd), x + (sx > 0 ? 0 : bw), Math.max(y, y + sy * bd)), 0, z(t.stage * 0.45), 0.25)
      block(stone, stone, rect(x - (sx > 0 ? bw : 0), Math.min(y, y + sy * bd * 0.6), x + (sx > 0 ? 0 : bw), Math.max(y, y + sy * bd * 0.6)), 0, z(t.stage * 0.8), 0.2)
    }
    // corner pinnacles on the stage's top
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const px = sx < 0 ? t.x0 + 0.45 : t.x1 - 0.45, py = sy < 0 ? t.y0 + 0.45 : t.y1 - 0.45, pr = Math.max(0.3, w * 0.06)
      block(stone, null, rect(px - pr, py - pr, px + pr, py + pr), z(t.stage), z(t.stage) + (t.gab - t.stage) * 0.25, 0)
      spire(stone, rect(px - pr, py - pr, px + pr, py + pr), z(t.stage) + (t.gab - t.stage) * 0.25, [px, py, z(t.gab) - 0.4])
    }
    // the octagonal belfry, its four gablets with openings, and the spire
    const R = w * 0.42, oct = circle(cx, cy, R, 8, Math.PI / 8)
    walls(stone, oct, z(t.stage), z(t.belfry))
    for (let k = 0; k < 4; k++) {
      const a = oct[(2 * k + 7) % 8], b = oct[(2 * k) % 8] // faces turned to the cardinal directions
      const { L, P } = onWall(a, b), hb = t.belfry - t.stage
      lancet(win, a, b, L * 0.28, L * 0.72, z(t.stage + hb * 0.2), z(t.stage + hb * 0.62), 0.05)
      // the gablet over the face, standing a little proud, apex at the gablets' height
      stone.tri(P(-0.05, z(t.belfry), 0.25), P(L + 0.05, z(t.belfry), 0.25), P(L / 2, z(t.gab), 0.25))
      const top: V3 = P(L / 2, z(t.gab), 0.25), back: V3 = P(L / 2, z(t.gab), -0.6)
      metal.quad(P(-0.05, z(t.belfry), 0.25), top, back, P(-0.05, z(t.belfry), -0.6))
      metal.quad(top, P(L + 0.05, z(t.belfry), 0.25), P(L + 0.05, z(t.belfry), -0.6), back)
    }
    block(trim, null, circle(cx, cy, R + 0.15, 8, Math.PI / 8), z(t.belfry) - 0.4, z(t.belfry), 0)
    spire(metal, circle(cx, cy, R * 0.72, 8, Math.PI / 8), z(t.belfry), [cx, cy, z(t.tip)])
    // the cross
    const cw = Math.max(0.18, w * 0.03)
    block(metal, metal, rect(cx - cw, cy - cw, cx + cw, cy + cw), z(t.tip) - 0.4, z(t.tip) + 1.4, 0)
    block(metal, metal, rect(cx - cw * 3.5, cy - cw, cx + cw * 3.5, cy + cw), z(t.tip) + 0.6, z(t.tip) + 0.95, 0)
    // its portal, and the lancets of the stage
    const a: XY = [t.x1, t.y1], b: XY = [t.x0, t.y1], dw = Math.min(1.1, w * 0.2)
    lancet(trim, a, b, w / 2 - dw - 0.35, w / 2 + dw + 0.35, z(0), z(3.3), 0.08)
    lancet(door, a, b, w / 2 - dw, w / 2 + dw, z(0), z(3.0), 0.12)
    return { a, b, w, r }
  }
  const tall = tower({ x0: NX1, y0: 15.8, x1: 10.1, y1: 22.3, stage: 20.4, belfry: 23.6, gab: 25.6, tip: 37.0 })
  for (const s of [-0.85, 0.85]) {
    const c = tall.w / 2 + s * 0.9
    lancet(win, tall.a, tall.b, c - 0.4, c + 0.4, z(8.0), z(10.0))
    lancet(win, tall.a, tall.b, c - 0.45, c + 0.45, z(12.6), z(17.6)) // the tall paired openings
  }
  {
    const side = onWall([10.1, 15.8], [10.1, 22.3]).L
    for (const s of [-0.85, 0.85]) lancet(win, [10.1, 15.8], [10.1, 22.3], side / 2 + s * 0.9 - 0.45, side / 2 + s * 0.9 + 0.45, z(12.6), z(17.6))
  }
  const small = tower({ x0: -9.8, y0: 15.5, x1: -5.5, y1: 20.3, stage: 14.5, belfry: 18.4, gab: 20.4, tip: 27.0 })
  lancet(win, small.a, small.b, small.w / 2 - 0.4, small.w / 2 + 0.4, z(8.0), z(11.5))

  const flood = (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : p[1] > 14 && n[1] > 0.5 ? 0.6 : 0.3)
  return [
    { part: stone, material: { ...finish('hr-sandstone', 0xc2bcad), floodlight: flood } as MaterialSpec },
    { part: roof, material: finish('hr-zinc', 0x6b6e73) as MaterialSpec },
    { part: metal, material: { ...finish('hr-spire', 0xa7adb2), floodlight: () => 0.35 } as MaterialSpec },
    { part: win, material: PALETTE.window as MaterialSpec },
    { part: trim, material: PALETTE.trim as MaterialSpec },
    { part: door, material: finish('hr-oak', 0x7a5c44) as MaterialSpec },
  ]
}

if (import.meta.main) {
  const parts = build().filter((x) => x.part.triangles > 0)
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Holy Rosary Cathedral', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 5000 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-holy-rosary-cathedral.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
