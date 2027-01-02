/**
 * Ellipson, Dortmund (1999, G. Schulze & Partner): a 17-storey office tower on
 * an elliptical plan, in violet-blue glazed brick. Low and detail models.
 *
 * Frame while drawing: x along the ellipse towards the south-east tip, y towards
 * the entrance (north-east), z up, metres; bearing 37.9. Origin 7.467495 E
 * 51.508095 N, the centre of the ellipse. Heights are given above sea level and
 * lowered by DATUM (98.95 m, about the lowest map terrain under the footprint).
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/26688152 (no parts). The car park to the west and
 *    the state office block to the north stand apart.
 *  - Geobasis NRW, dl-de/zero-2-0: DOM and DGM (1 m), laser points, true
 *    orthophoto, LoD2. https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - German Wikipedia, "Ellipson": opened July 1999, 17 floors (16 in its table),
 *    60 m, 65 m with the aerial. https://de.wikipedia.org/wiki/Ellipson
 *  - Photos:
 *  - Dortmund Ellipson.jpg — A.Savin, CC BY-SA 3.0, 2009-09-28
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Ellipson.jpg
 *  - Ellipsion.jpg — Thorsten Bachner, Public domain, 2006-09
 *    https://commons.wikimedia.org/wiki/File:Ellipsion.jpg
 *  - Ellipson, Haltepunkt Dortmund Stadthaus (1).jpg — Joehawkins, CC BY-SA 4.0, 2016-06-24
 *    https://commons.wikimedia.org/wiki/File:Ellipson,_Haltepunkt_Dortmund_Stadthaus_(1).jpg
 *  - Ellipson, Haltepunkt Dortmund Stadthaus (2).jpg — Joehawkins, CC BY-SA 4.0, 2016-06-24
 *    https://commons.wikimedia.org/wiki/File:Ellipson,_Haltepunkt_Dortmund_Stadthaus_(2).jpg
 *  - Ellipson2017 1.jpg — Eurext, CC BY-SA 4.0, 2017-10-14
 *    https://commons.wikimedia.org/wiki/File:Ellipson2017_1.jpg
 *  - Ellipson2017 2.jpg — Eurext, CC BY-SA 4.0, 2017-10-14
 *    https://commons.wikimedia.org/wiki/File:Ellipson2017_2.jpg
 *  - S-Bahn und U-Bahnhof Stadthaus 10.jpg — Joehawkins, CC BY-SA 4.0, 2016-06-13
 *    https://commons.wikimedia.org/wiki/File:S-Bahn_und_U-Bahnhof_Stadthaus_10.jpg
 *  - Sushi Kaiser im Ellipson.jpg — Joehawkins, CC BY-SA 4.0, 2016-06-13
 *    https://commons.wikimedia.org/wiki/File:Sushi_Kaiser_im_Ellipson.jpg
 *  - Dortmund City Panorama.jpg — DerMische, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_City_Panorama.jpg
 *
 * Measured
 *  - Ellipse 39.5 x 21.5 m (OSM outline, laser), coping 155.05, roof walk 154.7,
 *    penthouse 158.75 m a.s.l. = 59.5 m over the street, published 60 m. Its
 *    open court with chillers, roof boxes, canopy and the height of the letters.
 *  - Window sills: laser returns lie on 14 levels exactly 3.162 m apart, from
 *    107.6 to 148.7 m, and at both edges of the dark panel in the top opening.
 *  - Glazed bays, doors, foot windows, posts: photos through fitted cameras.
 * Counted: 17 storeys (two in the foot, 13 plain rows, two in one tall opening).
 *    71 window columns round the tower: no picture shows all of them. Cameras
 *    fitted to two photos from different sides both fit 71 best, but 70 is
 *    nearly as good, so the count may be one out.
 * Masts: both tips at 171.2 m a.s.l., 72 m up, from the camera fitted to the
 *    photo of 2009. This is more than the published 65 m. Their shadows in the
 *    orthophoto give about 172 (south-east mast) and 168 m (north-west mast);
 *    the highest laser return is 163.65 m.
 * Low model: 36 columns for 71 and storeys joined in pairs; no letters, doors,
 *    sills or thin roof gear.
 * Estimated: reveal depth, the bay at the south-west end (8.6 m along the wall)
 *    and the north edge of the bay beside the tip, hidden by trees.
 * Not seen in any photo: the foot from the north round to the south-west; it
 *    repeats the two rows of windows that start right of the entrance.
 * Lettering: "ELLIPSON" on the canopy, photo of 2016-06-13; the laser survey
 *    has returns from it at the same place. Tenants' signs are left out.
 * Left out: brick joints, blinds, red bands of the masts (drawn grey and white),
 *    street lamp, planters. Door sills lie 0.25 m over the real pavement so that
 *    the map's terrain does not cover them.
 *
 * Night: windows glow, canopy glass and signs stay dark (no night photo found).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'
import { type XY, type Face, at, bar, block, box, face, flat, panel, poly } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

const DATUM = 98.95
const Z = (asl: number) => asl - DATUM

// ===== The ellipse and its 71 window columns ================================
const A = 19.76, B = 10.76, COLS = 71
/** Points of an ellipse by distance along it, from the middle of the south-west side, anticlockwise. */
const ring = (() => {
  const N = 7200, s: number[] = [0], pt = (i: number): XY => { const t = (2 * Math.PI * i) / N - Math.PI / 2; return [A * Math.cos(t), B * Math.sin(t)] }
  for (let i = 1; i <= N; i++) { const a = pt(i - 1), b = pt(i); s.push(s[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])) }
  const L = s[N]
  return { L, at: (d: number): XY => { const m = ((d % L) + L) % L; let lo = 0, hi = N; while (hi - lo > 1) { const k = (lo + hi) >> 1; if (s[k] <= m) lo = k; else hi = k } const f = (m - s[lo]) / (s[hi] - s[lo]), a = pt(lo), b = pt(hi); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f] } }
})()
const PITCH = ring.L / COLS, WIDE = 0.84, DEEP = 0.24

// ===== Storeys ==============================================================
const H = 3.162, TALL = 1.92
const sill = (k: number) => Z(107.6 + H * k) // k = 0 is the third storey
const TOPSILL = Z(148.7), BAR1 = Z(150.65), BAR2 = Z(151.93), TOPHEAD = Z(153.93)
const RIM = Z(155.05), RING = Z(154.72), PENT = Z(158.75), SCREEN = Z(158.3)
/** Foot: two rows of windows, or tall glazed bays with sun blades (distances along the wall). */
const FOOT = Z(106.4), BAYHEAD = Z(105.87), BLADES = Z(104), TRANSOM = Z(102.22), GROUND = Z(99.5)
const BAYS: { a: number; b: number; door?: [number, number, 'glass' | 'metal'] }[] = [
  { a: 8.6, b: 14.25 }, { a: 16.15, b: 22.45 }, { a: 24.35, b: 31.5 },
  { a: 33.2, b: 39.1, door: [33.7, 37.7, 'glass'] }, { a: 40.95, b: 47.3, door: [42.16, 46.06, 'metal'] },
]

export function build(detail: boolean) {
  const brick = new Part(), window = new Part(), glass = new Part(), trim = new Part(), roof = new Part(), sign = new Part()
  const up: V3 = [0, 0, 1], down: V3 = [0, 0, -1]

  // ----- drum: one flat strip per window (the plain model joins pairs of windows and of storeys) -----
  const strips: { s0: number; s1: number }[] = []
  const COUNT = detail ? COLS : 36, wide = ring.L / COUNT
  for (let i = 0; i < COUNT; i++) strips.push({ s0: (i - 0.5) * wide, s1: (i + 0.5) * wide })
  const V = strips.map((q) => ring.at(q.s0)), F = V.map((p: XY, i: number) => face(p, V[(i + 1) % V.length]))
  const rows: [number, number][] = detail
    ? Array.from({ length: 13 }, (_: unknown, k: number): [number, number] => [sill(k), sill(k) + TALL])
    : [[sill(0), sill(0) + TALL], ...Array.from({ length: 6 }, (_: unknown, k: number): [number, number] => [sill(2 * k + 1) + 0.1, sill(2 * k + 2) + TALL - 0.1])]
  rows.push([TOPSILL, TOPHEAD])
  /** An opening's sides, with the grey metal frame of the window. */
  const jambs = (f: Face, s0: number, s1: number, z0: number, z1: number, d: number, part = roof) => {
    poly(part, [f.P(s0, z0, d), f.P(s0, z0, 0), f.P(s0, z1, 0), f.P(s0, z1, d)], [f.t[0], f.t[1], 0])
    poly(part, [f.P(s1, z0, d), f.P(s1, z0, 0), f.P(s1, z1, 0), f.P(s1, z1, d)], [-f.t[0], -f.t[1], 0])
  }
  const ledge = (part: Part, f: Face, s0: number, s1: number, z: number, d: number, n: V3) => poly(part, [f.P(s0, z, d), f.P(s1, z, d), f.P(s1, z, 0), f.P(s0, z, 0)], n)
  const pane = (f: Face, s0: number, s1: number, z0: number, z1: number) => {
    if (!detail && z0 === TOPSILL) { panel(window, f, { s0, s1, z0, z1: BAR1 }, -DEEP); panel(roof, f, { s0, s1, z0: BAR1, z1: BAR2 }, -DEEP); panel(window, f, { s0, s1, z0: BAR2, z1 }, -DEEP) } else panel(window, f, { s0, s1, z0, z1 }, -DEEP)
    jambs(f, s0, s1, z0, z1, -DEEP)
    ledge(brick, f, s0, s1, z1, -DEEP, down)
    if (detail) box(roof, f, s0 - 0.04, s1 + 0.04, z0 - 0.07, z0 + 0.03, -DEEP, 0.06, 'b')
    else ledge(roof, f, s0, s1, z0, -DEEP, up)
    if (detail) poly(roof, [f.P(s0 - 0.04, z0 - 0.07, 0), f.P(s1 + 0.04, z0 - 0.07, 0), f.P(s1 + 0.04, z0 - 0.07, 0.06), f.P(s0 - 0.04, z0 - 0.07, 0.06)], down)
  }
  F.forEach((f: Face, i: number) => {
    const w = detail ? WIDE : PITCH + WIDE - 0.45, a = (f.L - w) / 2, b = a + w
    panel(brick, f, { s0: 0, s1: a, z0: FOOT, z1: RIM }, 0); panel(brick, f, { s0: b, s1: f.L, z0: FOOT, z1: RIM }, 0)
    let z = FOOT
    for (const [z0, z1] of rows) { panel(brick, f, { s0: a, s1: b, z0: z, z1: z0 }, 0); pane(f, a, b, z0, z1); z = z1 }
    panel(brick, f, { s0: a, s1: b, z0: z, z1: RIM }, 0)
    // the top two storeys share one tall opening with a dark panel between them
    if (detail) box(roof, f, a, b, BAR1, BAR2, -DEEP, -DEEP + 0.08, 'lr')
    if (detail) for (const q of [BAR1, BAR2]) box(trim, f, a, b, q - 0.05, q + 0.05, -DEEP, -DEEP + 0.14, 'lr')
  })

  // ----- foot: the same strips, cut at the edges of the glazed bays -----
  F.forEach((f: Face, i: number) => {
    const { s0: q0, s1: q1 } = strips[i], m = (s: number) => ((s - q0) / (q1 - q0)) * f.L
    const own = BAYS.map((bay) => ({ bay, a: Math.max(q0, bay.a), b: Math.min(q1, bay.b) })).filter((o) => o.b - o.a > 1e-6)
    const cuts = own.flatMap((o) => [o.a, o.b]), near = BAYS.some((o) => q1 > o.a - 0.3 && q0 < o.b + 0.3)
    if (!near) {
      const w = detail ? WIDE : PITCH + WIDE - 0.45, a = (f.L - w) / 2, b = a + w
      panel(brick, f, { s0: 0, s1: a, z0: 0, z1: FOOT }, 0); panel(brick, f, { s0: b, s1: f.L, z0: 0, z1: FOOT }, 0)
      let z = 0
      for (const [z0, z1] of (detail ? [[Z(100.3), Z(102.17)], [Z(104), BAYHEAD]] : [[Z(100.4), Z(105.7)]])) { panel(brick, f, { s0: a, s1: b, z0: z, z1: z0 }, 0); pane(f, a, b, z0, z1); z = z1 }
      panel(brick, f, { s0: a, s1: b, z0: z, z1: FOOT }, 0)
      return
    }
    const D = -0.42, all = [q0, ...cuts, q1].sort((x: number, y: number) => x - y)
    for (let k = 0; k + 1 < all.length; k++) {
      const [x, y] = [all[k], all[k + 1]]
      if (y - x < 1e-6) continue
      const hit = own.find((o) => x > o.a - 1e-6 && y < o.b + 1e-6), a = m(x), b = m(y)
      if (!hit) { panel(brick, f, { s0: a, s1: b, z0: 0, z1: FOOT }, 0); continue }
      const { bay } = hit, first = x < bay.a + 1e-6, last = y > bay.b - 1e-6
      panel(brick, f, { s0: a, s1: b, z0: BAYHEAD, z1: FOOT }, 0); ledge(brick, f, a, b, BAYHEAD, D, down)
      panel(brick, f, { s0: a, s1: b, z0: 0, z1: GROUND }, 0); ledge(roof, f, a, b, GROUND, D, up)
      if (first) poly(brick, [f.P(a, GROUND, D), f.P(a, GROUND, 0), f.P(a, BAYHEAD, 0), f.P(a, BAYHEAD, D)], [f.t[0], f.t[1], 0])
      if (last) poly(brick, [f.P(b, GROUND, D), f.P(b, GROUND, 0), f.P(b, BAYHEAD, 0), f.P(b, BAYHEAD, D)], [-f.t[0], -f.t[1], 0])
      panel(window, f, { s0: a, s1: b, z0: GROUND, z1: detail ? BAYHEAD : BLADES }, D)
      // transom over the ground floor, posts, sun blades in front of the upper glass
      if (detail) box(trim, f, a, b, TRANSOM - 0.09, TRANSOM + 0.09, D, D + (bay.door ? 0.34 : 0.14), 'lr')
      if (!detail) { panel(roof, f, { s0: a, s1: b, z0: BLADES, z1: BAYHEAD }, D); continue }
      if (!last) box(trim, f, b - 0.05, b, GROUND, BLADES, D, D + 0.1, 'tr'), panel(trim, f, { s0: b - 0.05, s1: b, z0: BLADES, z1: BAYHEAD }, D + 0.06)
      if (!first) box(trim, f, a, a + 0.05, GROUND, BLADES, D, D + 0.1, 'tl')
      for (let j = 0; j < 5; j++) { const z = BLADES + 0.05 + j * 0.37; box(roof, f, a, b, z, z + 0.13, D + 0.12, D + 0.34, 'lrK') }
      if (bay.door) {
        const [da, db, kind] = bay.door, u = Math.max(x, da), v = Math.min(y, db)
        if (v - u < 0.05) continue
        const s0 = m(u), s1 = m(v), top = Z(101.77)
        if (kind === 'metal') {
          box(trim, f, s0, s1, GROUND, top, D, D + 0.17, (u > da + 1e-6 ? 'l' : '') + (v < db - 1e-6 ? 'r' : ''))
          // tall blue lights in the two door leaves
          for (const c of [43, 45.35]) if (c > u && c < v) box(sign, f, m(c) - 0.08, m(c) + 0.08, Z(99.75), Z(101.45), D + 0.17, D + 0.23, '')
        } else box(trim, f, s0, s1, top - 0.08, top + 0.04, D, D + 0.17, (u > da + 1e-6 ? 'l' : '') + (v < db - 1e-6 ? 'r' : ''))
      }
    }
  })

  // ----- pale coping and the roof walk behind it -----
  {
    const line = (d: number) => V.map((p: XY): XY => { const l = Math.hypot(p[0] / (A * A), p[1] / (B * B)); return [p[0] + ((p[0] / (A * A)) / l) * d, p[1] + ((p[1] / (B * B)) / l) * d] })
    const out = line(0.12), inn = line(-0.6), n = V.length, zt = RIM + 0.02, zb = Z(154.8)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, f = F[i], o: V3 = [f.n[0], f.n[1], 0]
      if (!detail) { poly(trim, [at(V[i], RIM), at(V[j], RIM), at(inn[j], RIM), at(inn[i], RIM)], up); poly(trim, [at(inn[i], RING), at(inn[j], RING), at(inn[j], RIM), at(inn[i], RIM)], [-o[0], -o[1], 0]); continue }
      poly(trim, [at(out[i], zb), at(out[j], zb), at(out[j], zt), at(out[i], zt)], o)
      poly(trim, [at(out[i], zt), at(out[j], zt), at(inn[j], zt), at(inn[i], zt)], up)
      poly(trim, [at(V[i], zb), at(V[j], zb), at(out[j], zb), at(out[i], zb)], down)
      poly(trim, [at(inn[i], RING), at(inn[j], RING), at(inn[j], zt), at(inn[i], zt)], [-o[0], -o[1], 0])
    }
    flat(roof, inn, RING)
  }

  // ----- penthouse: pale metal, with an open court for the chillers on the south-west -----
  {
    const a = 16.24, b = 7.35, xa = -11.9, xb = 2.75, low = (x: number) => -Math.acos(x / a) // angle of the point on the south-west side
    const n0 = detail ? 14 : 5, n1 = detail ? 34 : 11, ta = low(xa), tb = low(xb)
    const P = (t: number): XY => [a * Math.cos(t), b * Math.sin(t)]
    const screen = Array.from({ length: n0 + 1 }, (_: unknown, i: number) => P(ta + ((tb - ta) * i) / n0))
    const wall = Array.from({ length: n1 + 1 }, (_: unknown, i: number) => P(tb + ((ta + 2 * Math.PI - tb) * i) / n1))
    const court: XY[] = [screen[n0], [xb, -5.2], [-0.65, -5.2], [-9, -4], [xa, -2.9], screen[0]]
    const shell = (q: XY[], top: number) => { for (let i = 0; i + 1 < q.length; i++) { const f = face(q[i], q[i + 1]); panel(trim, f, { s0: 0, s1: f.L, z0: RING - 0.02, z1: top }, 0); if (detail && f.L > 0.4) for (const s of [0.25, 0.75]) box(trim, f, f.L * s - 0.07, f.L * s + 0.07, RING, top - 0.3, 0, 0.05) } }
    shell(wall, PENT); shell(screen, SCREEN)
    // walls of the court, looking into it
    for (let i = 0; i + 1 < court.length; i++) { const f = face(court[i + 1], court[i]); poly(trim, [at(court[i], RING), at(court[i + 1], RING), at(court[i + 1], PENT), at(court[i], PENT)], [-f.n[0], -f.n[1], 0].map((v: number) => -v) as V3) }
    const back = screen.map((p: XY, i: number): XY => [i % n0 ? p[0] * 0.985 : p[0], p[1] + 0.22])
    for (let i = 0; i < n0; i++) {
      const f = face(screen[i], screen[i + 1])
      poly(trim, [at(back[i], RING), at(back[i + 1], RING), at(back[i + 1], SCREEN), at(back[i], SCREEN)], [-f.n[0], -f.n[1], 0])
      poly(trim, [at(screen[i], SCREEN), at(screen[i + 1], SCREEN), at(back[i + 1], SCREEN), at(back[i], SCREEN)], up)
    }
    // roof with a dark edge
    const top: XY[] = [...wall.slice(0, -1), wall[n1], [xa, -2.9], [-9, -4], [-0.65, -5.2], [xb, -5.2]]
    flat(trim, top, detail ? PENT + 0.1 : PENT)
    if (detail) for (let i = 0; i < top.length; i++) { const f = face(top[i], top[(i + 1) % top.length]); if (f.L > 1e-6) box(roof, f, 0, f.L, PENT - 0.12, PENT + 0.16, -0.1, 0.1, 'K') }
    // chillers in the court
    const C = face([-8.9, -5.75], [-0.9, -6.55])
    box(roof, C, 0, C.L, RING, Z(157.2), -1.35, 0, 'bK')
    if (detail) for (let i = 0; i < 8; i++) { const s = C.L * ((i + 0.5) / 8); box(brick, C, s - 0.33, s + 0.33, Z(157.2), Z(157.3), -1, -0.35, 'bK') }
    // louvres towards the south-east
    wall.forEach((p: XY, i: number) => {
      if (i === n1) return
      const f = face(p, wall[i + 1]), x = (p[0] + wall[i + 1][0]) / 2
      if (p[1] > 0 || x < 12.8 || x > 16.1) return
      if (detail) { for (let j = 0; j < 6; j++) box(roof, f, 0.03, f.L - 0.03, Z(156.6) + j * 0.26, Z(156.6) + j * 0.26 + 0.15, 0, 0.12) } else box(roof, f, 0, f.L, Z(156.6), Z(158.1), 0, 0.1, '')
    })
    // boxes, masts, jibs of the facade lift and its carriage
    const T = PENT - 0.02
    for (const [x, y, r, h] of [[-8.25, 0.4, 1.1, 159.95], [-2.4, 2.5, 0.6, 159.8], [-2.4, -0.7, 0.6, 159.8], [3, 0, 0.7, 159.7]]) if (detail || r > 1) block(trim, x - r, x + r, y - r, y + r, T, Z(h), 'b')
    for (const x of [-4.3, 4.2]) {
      const y = 0, r = detail ? 0.17 : 0.24
      bar(roof, [x, y, T], [x, y, Z(168)], 2 * r)
      if (!detail) { bar(trim, [x, y, Z(167.98)], [x, y, Z(171.2)], 0.3); continue }
      const m = 6, z0 = 168, z1 = 171.2
      for (let i = 0; i < m; i++) bar(i % 2 ? trim : roof, [x, y, Z(z0 + ((z1 - z0) * i) / m) - (i ? 0 : 0.02)], [x, y, Z(z0 + ((z1 - z0) * (i + 1)) / m)], 0.18)
    }
    if (detail) for (const [x, y, e] of [[-15.2, 1.9, -1], [-15.2, -1.9, -1] ]) { bar(roof, [x, y, T], [x, y, Z(162)], 0.16); bar(roof, [x, y, Z(161.95)], [x + 0.9 * e, y, Z(162)], 0.12) }
    if (detail) block(trim, 0.4, 2.6, 8.2, 9.6, RING, Z(156.6), 'b')
  }

  // ----- glass canopy over the entrance, on slim posts, with the name on its edge -----
  {
    const all: XY[] = [[-0.6, 14.25], [2.4, 13.9], [5.4, 13.2], [8.4, 12.1], [11.2, 10.8], [13.8, 9], [15.8, 7], [17.1, 5.55]]
    // its line on the wall, on the facets of the drum
    const S0 = ring.L / 2, on = (d: number): XY => { const i = strips.findIndex((q) => d >= q.s0 && d < q.s1), k = (d - strips[i].s0) / (strips[i].s1 - strips[i].s0), p = V[i], q = V[(i + 1) % V.length]; return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k] }
    const sAt = (x: number) => { let lo = ring.L / 4, hi = S0 + 2; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (ring.at(m)[0] > x) lo = m; else hi = m } return lo }
    const pick = <T>(v: T[]): T[] => detail ? v : v.filter((_: T, i: number) => i % 2 === 0 || i === v.length - 1), front = pick(all)
    const xsIn = pick([-0.6, 2.2, 5, 7.8, 10.3, 12.7, 14.9, 16.9]), inn = xsIn.map((x: number) => on(sAt(x))), zi = Z(106.26), zf = Z(106.42)
    for (let i = 0; i + 1 < front.length; i++) {
      poly(glass, [at(inn[i], zi), at(inn[i + 1], zi), at(front[i + 1], zf), at(front[i], zf)], up)
      poly(glass, [at(inn[i], zi - 0.1), at(inn[i + 1], zi - 0.1), at(front[i + 1], zf - 0.1), at(front[i], zf - 0.1)], down)
      const f = face(front[i + 1], front[i]) // looks outwards
      box(trim, f, 0, f.L, Z(106.12), Z(106.5), -0.12, 0.06, 'K')
      const m = detail ? 2 : 1
      for (let j = 0; j < m; j++) {
        const k = j / m, q = (u: XY, v: XY): XY => [u[0] + (v[0] - u[0]) * k, u[1] + (v[1] - u[1]) * k], u = q(inn[i], inn[i + 1]), v = q(front[i], front[i + 1])
        if (detail || i % 2 === 0) bar(trim, at(u, zi - 0.2), at(v, zf - 0.2), j ? 0.1 : 0.18)
      }
    }
    const E = face(front[0], inn[0]); box(trim, E, 0, E.L, Z(106.02), Z(106.4), -0.1, 0.06, 'K')
    for (const [x, y] of [[0.7, 13.6], [9.2, 11.35], [15.3, 7.1]]) {
      const n = detail ? 8 : 4, r = 0.13, q = Array.from({ length: n }, (_: unknown, i: number): XY => [x + r * Math.cos((2 * Math.PI * i) / n), y + r * Math.sin((2 * Math.PI * i) / n)])
      q.forEach((p: XY, i: number) => { const f = face(p, q[(i + 1) % n]); panel(trim, f, { s0: 0, s1: f.L, z0: 0, z1: Z(106.22) }, 0) })
    }
    if (detail) {
      const pen = new Pen(), L = face([8.15, 11.95], [1.5, 13.87]), curve = (p: XY[]) => { pen.moveTo(p[0]); for (const q of p.slice(1)) pen.lineTo(q) }
      const G: Record<string, [number, (o: number) => void]> = {
        E: [0.55, (o: number) => { curve([[o + 0.55, 1], [o, 1], [o, 0], [o + 0.55, 0]]); curve([[o, 0.51], [o + 0.5, 0.51]]) }],
        L: [0.52, (o: number) => curve([[o, 1], [o, 0], [o + 0.52, 0]])],
        I: [0.02, (o: number) => curve([[o, 0], [o, 1]])],
        P: [0.6, (o: number) => curve([[o, 0], [o, 1], [o + 0.36, 1], [o + 0.56, 0.9], [o + 0.6, 0.73], [o + 0.56, 0.55], [o + 0.36, 0.46], [o, 0.46]])],
        S: [0.62, (o: number) => curve([[o + 0.6, 0.78], [o + 0.5, 0.95], [o + 0.3, 1], [o + 0.1, 0.93], [o + 0.04, 0.76], [o + 0.12, 0.6], [o + 0.5, 0.42], [o + 0.6, 0.25], [o + 0.52, 0.07], [o + 0.3, 0], [o + 0.1, 0.05], [o, 0.24]])],
        O: [0.84, (o: number) => curve(Array.from({ length: 15 }, (_: unknown, i: number): XY => [o + 0.42 + 0.42 * Math.cos((i * Math.PI) / 7), 0.5 + 0.5 * Math.sin((i * Math.PI) / 7)]))],
        N: [0.7, (o: number) => curve([[o, 0], [o, 1], [o + 0.7, 0], [o + 0.7, 1]])],
      }
      let x = 0
      for (const c of 'ELLIPSON') { G[c][1](x); x += G[c][0] + 0.33 }
      const k = L.L / (x - 0.33)
      strokes(sign, pen.paths, { width: 0.2, depth: 0.14, back: true, place: (u: number, v: number, w: number): V3 => L.P(u * k, Z(106.66) + v * 0.76, w - 0.1) })
      for (const s of [0.1, 0.3, 0.5, 0.7, 0.9]) bar(trim, L.P(L.L * s, Z(106.3), -0.03), L.P(L.L * s, Z(106.62), -0.03), 0.07)
      bar(trim, L.P(0, Z(106.56), -0.03), L.P(L.L, Z(106.56), -0.03), 0.07)
    }
  }

  const specs: [Part, MaterialSpec][] = [
    [brick, finish('ellipson-glazed-brick', 0x62619b, 0.45)],
    [window, { ...PALETTE.window, color: 0xa9bfd0 }],
    [glass, { ...PALETTE.glass, color: 0xbfd3da }],
    [trim, { ...PALETTE.trim, color: 0xd9dad6 }],
    [roof, { ...PALETTE.roof, color: 0x7e858d }],
    [sign, finish('ellipson-sign', 0x8fd0e6)],
  ]
  return specs
}

if (import.meta.main) {
  for (const [file, detail] of [['dortmund-ellipson.glb', false], ['dortmund-ellipson.detail.glb', true]] as [string, boolean][]) {
    const parts = build(detail), glb = writeGlb('dortmund-ellipson', parts.filter(([p]: [Part, MaterialSpec]) => p.triangles).map(([part, material]: [Part, MaterialSpec]) => ({ part, material })), { license: 'CC0-1.0' })
    writeFileSync(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(file, parts.reduce((n: number, [p]: [Part, MaterialSpec]) => n + p.triangles, 0), 'triangles', glb.length, 'bytes', parts.map(([p, m]: [Part, MaterialSpec]) => `${m.name} ${p.triangles}`).join(', '))
  }
}
