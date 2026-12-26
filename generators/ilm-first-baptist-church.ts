/**
 * First Baptist Church, 411 Market Street at Fifth Avenue, Wilmington, NC
 * (1860-70, Samuel Sloan of Philadelphia), with the education buildings and
 * the John A. Taylor House (church offices) that join it: low and detail
 * models, procedural, CC0-1.0.
 *   bun generators/ilm-first-baptist-church.ts
 *
 * Map frame: x roughly east, y roughly north, z up, metres, turned to bearing
 * 353.8. Origin -77.9438807, 34.2361326, the centroid of OSM way/392398812.
 * The code uses z in metres above the lidar's local zero (NAVD88 13.64 m) and
 * drops the model by BASE when written, so y = 0 is the lowest ground at the
 * footprint (the north-west car park). Elevation 0.
 *
 * IDENTITY: OSM way/392398812 "First Baptist Church", one outline over the
 * church, the rear education building, the gabled link, the west block and
 * the marble Taylor House at 411 Market Street (sign "First Baptist Church,
 * Church Offices" in p6). They all touch above ground, so they are one model.
 *
 * THE SPIRES TODAY. The taller, eastern spire fell into Market Street in
 * Hurricane Fran (September 1996, https://www.weather.gov/ilm/HurricaneFran)
 * and was rebuilt to its old size, 197 ft (WWAY, "History with Hud",
 * https://www.wwaytv3.com/history-with-hud-construction-of-the-three-tallest-structures-in-wilmington/).
 * After Hurricane Florence (2018) both spires stand whole in p1 and p2
 * (January 2020) and in the 2020 lidar, whose highest return is 60.2 m
 * (197.5 ft) above the corner pavement. No later loss was found. Both spires
 * are modelled complete.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (2020), 0.5 m grid: the spires'
 * axes, taper and tips (62.8 and about 37), gables, buttress tops, the nave's
 * ridge (23.8), eaves and ends, every flat roof and parapet, the link's
 * ridge. The Taylor House is 14.8 m wide in the lidar; OSM's outline there
 * takes in trees to the east.
 * SCALED from p1, p2 and p3 (cameras solved from lidar points, good to about
 * 0.5 m) and p5: windows, bands, buttress stages, portals, spire lucarnes.
 * SCALED from p6: the Taylor House front.
 * ESTIMATED: the nave's west bays (mirrored from the east), the Taylor
 * House's west side, the education building's windows (only a corner shows in
 * p2 and p3), the link's arch (its edge shows in p3 and p6). No photo
 * shows the north side or the west block, so those walls are plain.
 * LEFT OUT: lettering, wall lanterns' tracery, capital leaves, corbel heads,
 * leading, the signs, planting and fences, rooftop plant, and a slim chimney
 * behind the nave's west slope in p3 that the lidar does not place.
 *
 * Photos (evidence, Wikimedia Commons):
 *  p1, p2, p4, p6 "First Baptist Church - Wilmington, North Carolina 01.jpg",
 *     "... 02.jpg", "... 04.jpg" and "... 06.jpg", Farragutful, CC BY-SA 4.0
 *     (18 January 2020)
 *  p3 "First Baptist Church Wilmington North Carolina facing north.jpg",
 *     MarkRLindsey, CC BY-SA 3.0 (2016)
 *  p5 "First Baptist Church, Wilmington, NC IMG 4313.JPG", Billy Hathorn,
 *     CC BY-SA 3.0 (2012)
 * Aerial: USGS NAIP (public domain): dark slate nave, white flat roofs.
 * Night: windows glow; no night photo was found, so the brick stays unlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, prism, capRing, onFace, flatShape, extrudeShape, lathe, rect } from './sea-tacoma-union-station'
import { box, quadO, triO, slabRing, grow, panel } from './nash-tennessee-state-capitol'
import { writeLod, slab, parapet } from './ilm-federal-courthouse'
import { lower, lancet, archStrip, plate, octagon, buttress } from './ilm-st-james-church'

const BASE = 0.4
const NX = 15.9, NW = 5.9, NE = 25.9, NS = -25.6, NN = 4.1, EAVE = 10.9, RIDGE = 23.8 // the nave

function build(D: boolean) {
  const brick = new Part(), stone = new Part(), slate = new Part(), win = new Part(), flat = new Part(), oak = new Part()
  const seg = D ? 6 : 3
  const F = (x: number, y: number, n: XY): Face => ({ o: [x, y, 0], n })
  const DIRS: XY[] = [[0, -1], [1, 0], [0, 1], [-1, 0]]

  /** A lancet window: glass flush on the brick under a dark hood mould; its sill in detail. */
  const light = (f: Face, s: number, w: number, z0: number, za: number, hood = true, d = 0.05) => {
    const zs = za - w * 1.15
    flatShape(win, f, lancet(s, w, z0, zs, za, seg), d)
    if (hood && (D || w > 0.58)) archStrip(oak, f, s, w + 0.24, w + 0.56, zs - (D ? 0.5 : 0.2), zs, za + 0.2, za + 0.46, 0, 0.16, seg)
    if (D) slab(oak, f, s - w / 2 - 0.12, s + w / 2 + 0.12, z0 - 0.2, z0, 0, 0.14)
    if (D && za - z0 > 4) for (const k of [0.36, 0.7]) slab(stone, f, s - w / 2, s + w / 2, z0 + (za - z0) * k - 0.05, z0 + (za - z0) * k + 0.05, d, d + 0.03)
  }
  /** A portal: oak leaves in a pale arch on two shafts, brick orders and a dark hood. */
  const portal = (f: Face, s: number, z0: number, zs: number, za: number, w: number) => {
    flatShape(oak, f, lancet(s, w, z0, zs, za, seg), 0.05)
    archStrip(stone, f, s, w, w + 0.42, z0, zs, za, za + 0.3, 0, 0.16, seg)
    archStrip(brick, f, s, w + 0.42, w + 1.0, z0, zs, za + 0.3, za + 0.75, 0, 0.3, seg)
    archStrip(oak, f, s, w + 1.0, w + 1.5, zs - 0.4, zs, za + 0.75, za + 1.15, 0, 0.42, seg)
    if (D) {
      for (const e of [-1, 1]) {
        const p = onFace(f, s + e * (w / 2 + 0.34), 0, 0.34)
        lathe(stone, p[0], p[1], [[0.19, z0], [0.14, z0 + 0.25], [0.14, zs - 0.4], [0.23, zs - 0.05], [0.23, zs + 0.05], [0, zs + 0.05]], 8)
      }
      slab(brick, f, s - 0.03, s + 0.03, z0, zs - 0.1, 0.05, 0.08)
      slab(brick, f, s - w / 2, s + w / 2, zs - 0.1, zs + 0.06, 0.05, 0.1)
    }
    // steps, widest at the bottom
    const n = 4
    for (let i = 0; i < n; i++) slab(oak, f, s - w / 2 - 0.75, s + w / 2 + 0.75, BASE, z0 - (i * (z0 - 2.5)) / n - 0.02, 0, 0.75 + i * 0.36)
  }
  /** An octagonal spire from (half width, height) pairs, with a ball and rod. */
  const spire = (cx: number, cy: number, prof: [number, number][], ball: number, zb: number, rod: number) => {
    slate.loft(prof.map(([r, z]) => octagon(cx, cy, r).map(([x, y]): V3 => [x, y, z])))
    const [r, z] = prof[prof.length - 1]
    lathe(oak, cx, cy, [[r + 0.02, z - 0.1], [r + 0.2, z + 0.05], [r * 0.8, z + 0.25], [r * 0.7, zb - ball * 0.9], [ball, zb], [ball * 0.5, zb + ball * 0.85], [D ? 0.05 : 0.09, zb + ball], [0.03, rod - 0.02], [0, rod]], D ? 10 : 6)
  }
  /** Spire lucarnes on the four square faces: a louvred box under a steep gable. */
  const lucarnes = (cx: number, cy: number, r: (z: number) => number, w: number, z0: number, z1: number, za: number) => {
    for (const n of DIRS) {
      const R = r(z0) + 0.14, f = F(cx + n[0] * R, cy + n[1] * R, n), back = r(za) - R - 0.25
      extrudeShape(oak, f, [[-w / 2, z0], [w / 2, z0], [w / 2, z1], [0, za - 0.15], [-w / 2, z1]], back, 0)
      quadO(oak, onFace(f, -w / 2, z0, 0), onFace(f, w / 2, z0, 0), onFace(f, w / 2, z0, back), onFace(f, -w / 2, z0, back), [0, 0, -1])
      const o = 0.12, k = w / 2 + 0.12
      for (const e of [-1, 1]) {
        const a = onFace(f, e * k, z1 - 0.12, o), b = onFace(f, 0, za, o), c = onFace(f, 0, za, back), d = onFace(f, e * k, z1 - 0.12, back)
        const t: V3 = [-n[1] * e * (za - z1), n[0] * e * (za - z1), k]
        quadO(slate, a, b, c, d, t)
        quadO(slate, a, b, c, d, [-t[0], -t[1], -t[2]])
      }
      if (D) for (let i = 1; i < 6; i++) { const z = z0 + ((z1 - z0) * i) / 6; slab(slate, f, -w / 2 + 0.12, w / 2 - 0.12, z - 0.06, z + 0.06, 0, 0.04) }
    }
  }
  /** Gables on the four faces of a tower, their slate roofs dying into the spire. */
  const gables = (cx: number, cy: number, h: number, zf: number, za: number, w: number, deep: number) => {
    for (const n of DIRS) {
      const f = F(cx + n[0] * h, cy + n[1] * h, n)
      const up = (za - zf) / w
      flatShape(brick, f, [[-w, zf], [w, zf], [0, za]], 0)
      for (const e of [-1, 1]) {
        const s = e * (w + 0.12), z = zf - 0.12 * up, t: V3 = [-n[1] * e * up, n[0] * e * up, 1]
        const q = (S: number, Z: number, d: number) => onFace(f, S, Z, d)
        quadO(slate, q(s, z, 0.25), q(0, za + 0.1, 0.25), q(0, za + 0.1, -deep), q(s, z, -deep), t)
        quadO(stone, q(s, z, 0.25), q(0, za + 0.1, 0.25), q(0, za - 0.42, 0.25), q(s - e * 0.25, z, 0.25), [n[0], n[1], 0])
        quadO(oak, q(s - e * 0.25, z, 0.25), q(0, za - 0.42, 0.25), q(0, za - 0.42, 0), q(s - e * 0.25, z, 0), [-t[0], -t[1], -1])
        quadO(oak, q(s, z, 0.25), q(s - e * 0.25, z, 0.25), q(s - e * 0.25, z, 0), q(s, z, 0), [0, 0, -1])
      }
    }
  }
  /** A stepped stone band round a ring: each course a little proud of the one above. */
  const band = (ring: XY[], z0: number, z1: number, courses: number) => {
    const n = D ? courses : 1, h = (z1 - z0) / n
    for (let i = 0; i < n; i++) slabRing(stone, grow(ring, 0.12 + (n - 1 - i) * 0.11), z0 + i * h, z0 + (i + 1) * h)
  }

  // ---------------------------------------------------------------- the nave
  prism(brick, null, rect(NW, NS, NE, NN), BASE, EAVE)
  const sl = (RIDGE - EAVE) / (NE - NX), o = 0.45
  for (const e of [-1, 1]) {
    const xe = NX + e * (NE - NX + o), ze = EAVE - o * sl, t: V3 = [e * sl, 0, 1], k = 0.35
    const y0 = NS - 0.3, y1 = NN + 0.15
    quadO(slate, [xe, y0, ze], [xe, y1, ze], [NX, y1, RIDGE], [NX, y0, RIDGE], t)
    quadO(oak, [xe, y0, ze - k], [xe, y1, ze - k], [NX + e * (NE - NX), y1, ze - k], [NX + e * (NE - NX), y0, ze - k], [0, 0, -1])
    quadO(oak, [xe, y0, ze], [xe, y1, ze], [xe, y1, ze - k], [xe, y0, ze - k], [e, 0, 0])
    for (const [y, s] of [[y0, -1], [y1, 1]]) {
      quadO(s < 0 ? stone : oak, [xe, y, ze], [NX, y, RIDGE], [NX, y, RIDGE - 0.75], [xe, y, ze - 0.75], [0, s, 0])
      quadO(oak, [xe, y, ze - 0.75], [NX, y, RIDGE - 0.75], [NX, y - s * 0.32, RIDGE - 0.75], [xe, y - s * 0.32, ze - 0.75], [-e * sl, 0, -1])
    }
  }
  for (const s of [-1, 1]) triO(brick, [NW, s < 0 ? NS : NN, EAVE], [NE, s < 0 ? NS : NN, EAVE], [NX, s < 0 ? NS : NN, RIDGE], [0, s, 0])
  // chimneys on the ridge at both ends
  box(brick, NX - 0.85, NS + 0.5, NX + 0.85, NS + 1.5, RIDGE - 1.6, 24.8)
  box(brick, NX - 0.6, NN - 1.3, NX + 0.6, NN - 0.4, RIDGE - 1.2, 24.6)
  // the Market Street front
  const front = F(NX, NS, [0, -1])
  for (const [a, b] of [[8.1, 21.2]]) for (let i = 0; i < (D ? 3 : 1); i++) {
    const n = D ? 3 : 1, h = 0.75 / n
    slab(stone, front, a - NX, b - NX, 7.6 + i * h, 7.6 + (i + 1) * h, 0, 0.12 + (n - 1 - i) * 0.09)
  }
  light(front, 0, 1.2, 9.1, 16.45, true)
  for (const e of [-1, 1]) { light(front, e * 1.62, 0.72, 9.1, 14.1); light(front, e * 4.75, 0.6, 9.1, 12.4) }
  portal(front, 0.35, 3.1, 4.9, 6.2, 1.95)
  for (const s of [-4.2, 4.6]) for (const e of [-1, 1]) light(front, s + e * 0.5, 0.5, 3.6, 5.6)
  const trefoil = (f: Face, z: number, r: number) => {
    const c = (R: number, n: number): XY[] => Array.from({ length: n }, (_, i) => [R * Math.cos((2 * Math.PI * i) / n), z + R * Math.sin((2 * Math.PI * i) / n)])
    if (D) extrudeShape(oak, f, c(r + 0.16, 14), 0, 0.05)
    flatShape(win, f, c(r, D ? 14 : 8), D ? 0.09 : 0.05)
  }
  trefoil(front, 19.6, 0.36)
  // the long sides: buttresses and single lancets
  for (const e of [-1, 1]) {
    const f = F(e > 0 ? NE : NW, 0, [e, 0])
    const last = e > 0 ? 2.4 : -7
    for (const y of [-19.1, -15.2, -11.3, -7.4, -3.5, 0.4]) if (y < last) {
      buttress(brick, f, e * y - 0.35, e * y + 0.35, BASE, 5.3, 0.95, 0.5, 0.7, stone)
      buttress(brick, f, e * y - 0.35, e * y + 0.35, 5.9, 8.7, 0.5, 0.05, 0.8, stone)
    }
    for (const y of [-17.15, -13.25, -9.35, -5.45, -1.55, 2.2]) if (y < last) light(f, e * y, 1.05, 4.4, 8.9, false)
  }

  // ----------------------------------------------------------- the east tower
  const EX = 24.95, EY = -24.8, EH = 3.0
  {
    const core = rect(EX - EH, EY - EH, EX + EH, EY + EH)
    prism(brick, slate, core, BASE, 21)
    // the corner piers: pairs of buttresses with a notch between them
    const pier = (ex: number, ey: number, w: number, out: number, z0: number, z1: number, cap: number) => {
      const cx = EX + ex * EH, cy = EY + ey * EH
      const X = (v: number) => cx + ex * v, Y = (v: number) => cy + ey * v
      const bx = (a: number, b: number, c: number, d: number, za: number, zb: number) =>
        box(brick, Math.min(X(a), X(b)), Math.min(Y(c), Y(d)), Math.max(X(a), X(b)), Math.max(Y(c), Y(d)), za, zb)
      if (D) {
        bx(-w, out - 0.35, -w, out - 0.35, z0, z1)
        bx(-w, 0.05, 0, out, z0, z1); bx(0, out, -w, 0.05, z0, z1)
      } else bx(-w, out, -w, out, z0, z1)
      // gabled tops, one to each face
      const top = (f: Face, s0: number, s1: number) => {
        const a = Math.min(s0, s1), b = Math.max(s0, s1)
        plate(brick, f, [[a, z1], [b, z1], [(a + b) / 2, z1 + cap]], -0.9, 0)
      }
      const fy = F(cx, Y(out), [0, ey]), fx = F(X(out), cy, [ex, 0])
      const sy = (v: number) => -ey * ex * v, sx = (v: number) => ex * ey * v
      const wide = D ? 0.05 : out
      top(fy, sy(-w), sy(wide)); top(fx, sx(-w), sx(wide))
    }
    for (const ex of [-1, 1]) for (const ey of [-1, 1]) {
      pier(ex, ey, 1.05, 1.15, BASE, 9.0, 0.02)
      pier(ex, ey, 1.0, 0.95, 9.0, 15.4, 0.95)
      pier(ex, ey, 0.85, 0.5, 15.4, 20.8, 1.1)
      if (D) { pier(ex, ey, 1.12, 1.3, BASE, 4.2, 0.02); pier(ex, ey, 1.2, 1.45, BASE, 3.3, 0.02) }
    }
    // the stepped band, broken round the piers
    const P = EH + 1.15, w = 1.95
    const ring: XY[] = [[-P, -P], [-w, -P], [-w, -EH], [w, -EH], [w, -P], [P, -P], [P, -w], [EH, -w], [EH, w], [P, w], [P, P], [w, P], [w, EH], [-w, EH], [-w, P], [-P, P], [-P, w], [-EH, w], [-EH, -w], [-P, -w]].map(([x, y]): XY => [EX + x, EY + y])
    band(ring, 9.0, 9.95, 3)
    for (const n of DIRS) {
      const f = F(EX + n[0] * EH, EY + n[1] * EH, n), inner = n[1] > 0 || n[0] < 0
      if (!inner) {
        light(f, 0, 1.1, 10.4, 17.3)
        for (const e of [-1, 1]) light(f, e * 1.38, 0.52, 10.4, 16.0)
        portal(f, 0, 3.2, 5.2, 7.1, 1.95)
      }
      // louvred oculus and the small ring over it
      const c = (z: number, r: number, k: number): XY[] => Array.from({ length: k }, (_, i) => [r * Math.cos((2 * Math.PI * i) / k), z + r * Math.sin((2 * Math.PI * i) / k)])
      if (D) extrudeShape(oak, f, c(19.3, 0.86, 18), 0, 0.06)
      flatShape(stone, f, c(19.3, 0.7, D ? 18 : 10), D ? 0.1 : 0.06)
      flatShape(oak, f, c(22.1, 0.24, 8), 0.05)
    }
    gables(EX, EY, EH, 18.9, 25.9, 2.35, EH)
    const r = (z: number) => 0.25 + 0.0735 * (58.8 - z)
    spire(EX, EY, [[2.85, 20.8], [2.72, 25.2], [r(40), 40], [0.25, 58.8]], 0.42, 59.9, 62.6)
    lucarnes(EX, EY, r, 1.0, 31.4, 35.6, 37.8)
    lucarnes(EX, EY, r, 0.6, 48.6, 50.7, 52.4)
  }

  // ----------------------------------------------------------- the west tower
  const WX = 5.8, WY = -24.8
  {
    const ST: [number, number, number][] = [[2.35, BASE, 8.6], [2.2, 8.6, 13], [2.05, 13, 17.25]]
    for (const [h, a, b] of ST) prism(brick, null, rect(WX - h, WY - h, WX + h, WY + h), a, b)
    band(rect(WX - 2.35, WY - 2.35, WX + 2.35, WY + 2.35), 7.6, 8.6, 2)
    slabRing(stone, rect(WX - 2.3, WY - 2.3, WX + 2.3, WY + 2.3), 12.7, 13.0)
    // corner buttresses with pale weatherings, shorter and slimmer by stage
    for (const n of DIRS) for (const e of [-1, 1]) {
      const at = (h: number) => F(WX + n[0] * h, WY + n[1] * h, n)
      const b = (h: number, z0: number, z1: number, d: number, k: number) => {
        const s = e * (h - 0.3)
        buttress(brick, at(h), s - 0.42 + (e > 0 ? 0.12 : -0.12), s + 0.42 + (e > 0 ? 0.12 : -0.12), z0, z1, d, 0.02, k, stone)
      }
      b(2.35, BASE, 7.5, 0.75, 1.0); b(2.2, 8.4, 12.3, 0.6, 0.85); b(2.05, 12.9, 15.2, 0.45, 0.7)
    }
    for (const n of DIRS) {
      const low = n[1] < 0 || n[0] < 0
      const at = (h: number) => F(WX + n[0] * h, WY + n[1] * h, n)
      for (const e of [-1, 1]) {
        light(at(2.05), e * 0.52, 0.56, 13.5, 15.6)
        if (low) { light(at(2.2), e * 0.52, 0.56, 9.2, 12.0); light(at(2.35), e * 0.52, 0.56, 3.5, 5.6) }
      }
      if (low) flatShape(win, at(2.35), [[0, 6.35], [0.24, 6.75], [0, 7.15], [-0.24, 6.75]], 0.05)
    }
    slabRing(oak, rect(WX - 2.35, WY - 2.35, WX + 2.35, WY + 2.35), 16.3, 16.85)
    gables(WX, WY, 2.15, 16.75, 19.3, 1.05, 2.1)
    for (const n of DIRS) trefoil(F(WX + n[0] * 2.15, WY + n[1] * 2.15, n), 17.35, 0.26)
    const r = (z: number) => 0.16 + 0.1 * (34.4 - z)
    // broaches: the square eaves drawn in to the octagon
    const O = octagon(WX, WY, r(18.6)).map(([x, y]): V3 => [x, y, 18.6])
    const Q: XY[] = [[1, 1], [-1, 1], [-1, -1], [1, -1]]
    const C = Q.map(([a, b]): V3 => [WX + a * 2.4, WY + b * 2.4, 16.85])
    for (let i = 0; i < 4; i++) {
      const p = O[(i * 2 + 1) % 8], q = O[(i * 2 + 2) % 8], q2 = O[(i * 2 + 3) % 8], c = C[i], c2 = C[(i + 1) % 4]
      slate.tri(c, q, p)
      slate.quad(c, c2, q2, q)
    }
    spire(WX, WY, [[r(18.6), 18.6], [0.16, 34.4]], 0.32, 35.4, 37.6)
    lucarnes(WX, WY, r, 0.68, 21.2, 23.5, 25)
  }

  // ------------------------------------------- the education building and links
  /** A flat-roofed brick block with a coped parapet. */
  const block = (ring: XY[], zr: number, zp: number, coping = true) => {
    prism(brick, null, ring, BASE, zp)
    capRing(flat, grow(ring, -0.35), zr)
    parapet(coping ? stone : brick, ring, zr, zp, 0.35)
    capRing(brick, ring, BASE, false)
  }
  const EDU: XY[] = [[-5.8, -4.8], [5.8, -4.8], [5.8, 3], [30.4, 3], [30.4, 20.6], [-5.8, 20.6]]
  block(EDU, 12.3, 13.5)
  box(brick, 3.2, -1.9, 10.4, 6.2, 12.2, 15.2, flat)
  block(rect(18.2, 20.4, 28.8, 25.6), 6.9, 8.1)
  /** Rows of square-headed windows with pale surrounds. */
  const rows = (f: Face, ss: number[], w: number, zs: [number, number][]) => {
    for (const s of ss) for (const [a, b] of zs) {
      if (D) panel(stone, f, s, w + 0.36, a - 0.18, b + 0.18, 0.04)
      panel(win, f, s, w, a, b, D ? 0.09 : 0.05)
      if (D) slab(stone, f, s - 0.05, s + 0.05, a, b, 0.09, 0.12)
    }
  }
  const Z3: [number, number][] = [[3.2, 5.0], [6.4, 8.2], [9.6, 11.4]]
  rows(F(30.4, 0, [1, 0]), [5.6, 9.8, 14, 18.2], 1.7, Z3)
  rows(F(0, -4.8, [0, -1]), [-3.6, 0, 3.4], 1.6, Z3)
  // the gabled link, its arch to Market Street
  const LW = -13.6, LE = -5.7, LS = -5.6, LN = 15.9, LX = (LW + LE) / 2 - 0.7, LZ = 8.0, LR = 11.1
  prism(brick, null, rect(LW, LS, LE, LN), BASE, LZ)
  capRing(flat, rect(LW, LS, LE, LN), LZ)
  capRing(brick, rect(LW, LS, LE, LN), BASE, false)
  for (const e of [-1, 1]) quadO(slate, [LX + e * 2.7, LS + 0.35, LZ], [LX + e * 2.7, LN - 0.35, LZ], [LX, LN - 0.35, LR], [LX, LS + 0.35, LR], [e, 0, 1])
  for (const [y, s] of [[LS, -1], [LN, 1]]) {
    const f = F(LX, y, [0, s])
    plate(brick, f, [[-2.95, LZ], [2.95, LZ], [2.95, LZ + 0.3], [0, LR + 0.45], [-2.95, LZ + 0.3]], -0.35, 0)
    for (const e of [-1, 1]) extrudeShape(stone, f, [[e * 2.95, LZ + 0.3], [0, LR + 0.45], [0, LR + 0.15], [e * 2.95, LZ]], 0, 0.1)
  }
  const lf = F(LX, LS, [0, -1])
  flatShape(win, lf, lancet(0, 3.0, 2.9, 4.5, 6.9, seg), 0.05)
  archStrip(stone, lf, 0, 3.0, 3.7, 2.9, 4.5, 6.9, 7.35, 0, 0.2, seg)
  if (D) for (const s of [-0.5, 0.5]) slab(stone, lf, s - 0.06, s + 0.06, 2.9, 6.1, 0.05, 0.1)
  // the west block behind the Taylor House
  block(rect(-38.4, -0.6, LW, 10.6), 8.0, 8.6)

  // --------------------------------------------------------- the Taylor House
  const TW = -33.7, TE = -18.9, TS = -19.5, TN = -2.4, TC = (TW + TE) / 2, TOP = 12.3
  const hw = (TE - TW) / 2, R = 1.9, RD = 2.1 // the recessed centre bay
  const T: XY[] = [[TW, TS], [TC - R, TS], [TC - R, TS + RD], [TC + R, TS + RD], [TC + R, TS], [TE, TS], [TE, TN], [TW, TN]]
  prism(stone, null, T, BASE, 10.9)
  capRing(stone, rect(TC - R, TS, TC + R, TS + RD), 3.2) // the porch floor
  slab(stone, F(TC, TS, [0, -1]), -R, R, BASE, 3.2, -0.1, 0)
  const outer = rect(TW, TS, TE, TN)
  slabRing(stone, grow(outer, 0.12), 10.9, 11.2)
  prism(stone, null, outer, 11.2, TOP)
  capRing(flat, grow(outer, -0.4), 11.7)
  parapet(stone, outer, 11.7, TOP, 0.4)
  box(stone, -28.9, -14.6, -25, -8, 11.6, 15.5, flat) // roof lantern house
  const tf = F(TC, TS, [0, -1])
  for (const [a, b] of [[-hw, -hw + 1], [-R - 0.95, -R], [R, R + 0.95], [hw - 1, hw]]) {
    slab(stone, tf, a, b, BASE, 10.9, 0, 0.12) // pilasters
    plate(stone, tf, [[a, TOP - 0.1], [b, TOP - 0.1], [b, TOP + 0.45], [a, TOP + 0.45]], -0.4, 0.06)
  }
  const sash = (f: Face, s: number, w: number, a: number, b: number) => {
    panel(win, f, s, w, a, b, 0.05)
    slab(stone, f, s - w / 2 - 0.2, s + w / 2 + 0.2, b + 0.22, b + 0.4, 0, 0.16)
    if (D) { slab(flat, f, s - w / 2, s + w / 2, (a + b) / 2 - 0.05, (a + b) / 2 + 0.05, 0.05, 0.1); slab(flat, f, s - 0.04, s + 0.04, a, b, 0.05, 0.08); slab(stone, f, s - w / 2 - 0.15, s + w / 2 + 0.15, a - 0.15, a, 0, 0.14) }
  }
  for (const e of [-1, 1]) { sash(tf, e * 4.65, 1.35, 8.4, 10.3); sash(tf, e * 4.65, 1.45, 3.5, 6.6) }
  const bk = F(TC, TS + RD, [0, -1])
  panel(win, bk, 0, 2.2, 3.2, 6.5, 0.04); panel(oak, bk, 0, 1.15, 3.2, 5.6, 0.08)
  panel(win, bk, 0, 2.2, 7.55, 9.9, 0.04); panel(oak, bk, 0, 1.15, 7.55, 9.6, 0.08)
  // the balcony across the recess
  box(stone, TC - R, TS + 0.05, TC + R, TS + RD, 7.1, 7.5)
  box(stone, TC - R, TS + 0.05, TC + R, TS + 0.3, 8.4, 8.6)
  if (D) for (let i = 0; i < 9; i++) { const x = TC - R + 0.25 + (i * (2 * R - 0.5)) / 8; box(stone, x - 0.09, TS + 0.09, x + 0.09, TS + 0.26, 7.5, 8.4) }
  else box(stone, TC - R, TS + 0.12, TC + R, TS + 0.24, 7.5, 8.4)
  capRing(stone, rect(TC - R, TS, TC + R, TS + RD), 10.9, false)
  // marble steps between cheek walls
  for (let i = 0; i < 6; i++) box(stone, TC - 2.3, TS - 0.4 - (i + 1) * 0.36, TC + 2.3, TS - 0.05 - i * 0.36, BASE, 3.2 - (i + 0.5) * 0.23)
  for (const e of [-1, 1]) box(stone, TC + e * 2.85 - 0.6, TS - 2.3, TC + e * 2.85 + 0.6, TS, BASE, 3.25)
  // side walls
  for (const y of [-16.8, -12.9, -9, -5.1]) for (const [f, s] of [[F(TW, 0, [-1, 0]), -y], [F(TE, 0, [1, 0]), y]] as [Face, number][]) { sash(f, s, 1.35, 8.4, 10.3); if (y < -10.5) sash(f, s, 1.45, 3.5, 6.6) }
  // low brick wings either side of the house
  block(rect(-37.1, -10.4, TW, -0.6), 7.4, 7.9)
  block(rect(TE, -9.9, LW, -0.6), 7.4, 7.9)

  for (const r of [rect(NW, NS, NE, NN), outer]) capRing(brick, r, BASE, false)
  const parts = [
    { part: brick, material: finish('first-baptist-brick', 0xb06c59) },
    { part: stone, material: finish('first-baptist-stone', 0xe6dfd0) },
    { part: slate, material: finish('first-baptist-slate', 0x6f7a86) },
    { part: win, material: PALETTE.window },
    { part: flat, material: finish('first-baptist-flat-roof', 0xdcdcd8) },
    { part: oak, material: finish('first-baptist-oak', 0x6e4c3e) },
  ]
  lower(parts.map((p) => p.part), BASE)
  return writeLod('ilm-first-baptist-church', 'First Baptist Church', parts, { bearing: 353.8, height: 62.2, replaces: ['way/392398812'] }, D)
}

if (import.meta.main) { await build(false); await build(true) }
