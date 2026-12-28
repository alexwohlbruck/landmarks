/**
 * Killesbergturm (Joerg Schlaich, Schlaich Bergermann und Partner, 2001), the
 * cable-net observation tower in the Hoehenpark Killesberg.
 *
 *   bun generators/stuttgart-killesbergturm.ts
 *     -> models/stuttgart-killesbergturm.glb and .detail.glb
 *
 * Frame: anchor 9.17124, 48.80526 (the mast), bearing 0. y = 0 is 359.40 m
 * a.s.l., 0.3 m under the lowest map terrain at the foundation ring; the
 * tower's own zero is 360.20 m (LIFT = 0.8 m).
 *
 * Published (Wikipedia de "Killesbergturm", Wikidata Q1741370): 40.4 m without
 * the weather vane; 21 m across at the foot; mast 508 mm on a hinged foot;
 * platforms at 8, 16, 24 and 31 m; net of 48 spiral ropes, 24 mm, from the
 * foundation ring to the compression ring at 33.5 m; 24 ropes from there to
 * the masthead; two spiral stairs, 174 steps each; floodlights under every
 * platform, more above the top one.
 *
 * Measured on two photos (2018, from the south-south-east and from the west),
 * each with a camera fitted to the ring's 24 corners, the masthead and foot:
 * - platforms are flat 24-sided discs, radius 7.4, 5.4, 4.4 and 4.1 m, each
 *   with a round eye at the mast and two opposite cut-outs where the stairs
 *   come up through it; which corners the cut-outs run between;
 * - the net: its ropes meet every 7.5 degrees at 0, 4.4, 8, 12.4, 16, 20.4, 24,
 *   27.4, 31 and 33.5 m, so a rope turns 67.5 degrees on its way up;
 * - the stairs, a double helix climbing clockwise (seen from above), the angle
 *   each flight starts and ends at (+-5 degrees), 1.1 m wide, an outer tube and
 *   an inner plate with open steps between;
 * - ring radius 4.25 m, the vane (4 m tall with its rod, 2 m wide).
 * The turn of the whole tower against north comes from the lower stair ends in
 * OSM (ways 1259775511, 1259775512) and the orthophoto, +-7 degrees.
 *
 * Thin parts follow the bridge rule: every second rope of the net and of the
 * masthead fan is drawn, three to five times its real thickness. Mesh guards
 * are a top rope and posts.
 * Estimated: the vane's bearing (it turns), beam depths, floodlight housings,
 *   post spacing.
 * Left out: the wire mesh, the hanger ropes and clamps, name plates on the
 *   steps, the vane's two gold crowns, the free-standing boards and signposts at the foot.
 *
 * Night: "Killesberg Tower Night 2.jpg" (2010) shows the undersides of all four
 * platforms washed by the floodlights hung below them, and one light at the
 * masthead; stairs, net and ring stay dark.
 *
 * Levels and terrain: DGM1, DOM1, DOP20, LGL-BW (2026), www.lgl-bw.de,
 * Datenlizenz Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de
 * Photos, all commons.wikimedia.org/wiki/File:...
 *   "Killesbergturm Stuttgart.jpg", CatalpaSpirit, CC BY-SA 4.0 (2018, SSE; fitted)
 *   "Killesbergturm-01.jpg", "-03.jpg", "-04-Nahaufnahme.jpg", Muck, CC BY-SA 4.0
 *     (2018, south and west; -03 fitted)
 *   "Killesberg Tower.jpg", pjt56, CC BY 3.0 (2010)
 *   "Killesberg Tower Night 2.jpg", pjt56, CC BY 3.0 (2010)
 *   "Killesberg Tower-pjt5.jpg", Pjt56, CC BY-SA 4.0 (2018, steps, posts, net)
 *   "Killesberg Tower Base.jpg", Riturpd, CC BY-SA 4.0 (2019, from below)
 *   "Killesbergturm Blick nach unten.jpg", Sven Dittmar, public domain (foundations)
 *   "Killesbergturm februar nachmittag.JPG", Ars662001, CC BY-SA 3.0 (2012)
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, cross, len, sub, type V3, type MaterialSpec } from './mesh'
import { finish } from './palette'

const ID = 'stuttgart-killesbergturm', NAME = 'Killesbergturm'
type P2 = [number, number]
const TAU = Math.PI * 2, RAD = Math.PI / 180
/** y = 0 a.s.l., and the tower's own zero above it. */
const BASE = 359.4, LIFT = 360.2 - BASE

const lerp = (x: number, X: number[], Y: number[]) => {
  let i = 0
  while (i < X.length - 2 && x > X[i + 1]) i++
  return Y[i] + ((x - X[i]) / (X[i + 1] - X[i])) * (Y[i + 1] - Y[i])
}
/** The levels where the net's ropes cross, 7.5 degrees further round each time, and its radius there. */
const NODE = [0, 4.4, 8, 12.4, 16, 20.4, 24, 27.4, 31, 33.5]
const NETR = [10.5, 8.75, 7.55, 6.3, 5.55, 4.95, 4.6, 4.38, 4.27, 4.25]
const net = (z: number) => lerp(z, NODE, NETR)
/** Ground (DGM1) at the foundation ring, every 30 degrees from north. */
const GROUND = [360.19, 360.16, 360.08, 360.01, 360.04, 360.05, 359.91, 359.77, 359.76, 359.98, 360.08, 360.19, 360.19]
const ground = (deg: number) => lerp(((deg % 360) + 360) % 360, GROUND.map((_, i) => i * 30), GROUND) - BASE - LIFT

/** Platforms: level, radius, the eye's radius, the cut-out's inner radius and its two corners (compass degrees; the other is opposite). */
const DECKS = [
  { z: 8, r: 7.4, eye: 3.3, cut: 5.0, from: 157.5, to: 187.5 },
  { z: 16, r: 5.4, eye: 1.3, cut: 3.75, from: 112.5, to: 172.5 },
  { z: 24, r: 4.42, eye: 0.95, cut: 2.75, from: 142.5, to: 202.5 },
  { z: 31, r: 4.12, eye: 0.92, cut: 2.5, from: 172.5, to: 232.5 },
]
/** Flights: where each starts; it lands at its platform's `to` corner. The other stair is opposite. */
const START = [110, 56, 36, 69]

function build(detail: boolean) {
  const steel = new Part(), dark = new Part(), deck = new Part(), green = new Part(), floor = new Part(), lamp = new Part()

  // ---- helpers -------------------------------------------------------------
  const add = (a: V3, b: V3, s = 1): V3 => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]
  const unit = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
  /** The point at compass bearing `deg`, `r` out from the mast, `z` above the tower's zero. */
  const at = (deg: number, r: number, z: number): V3 => [Math.sin(deg * RAD) * r, Math.cos(deg * RAD) * r, z + LIFT]

  /** A closed round bar through points, `n` sides, mitred at the bends. */
  const tube = (p: Part, pts: V3[], d: number, n = 3) => {
    let u: V3 | null = null
    const rings = pts.map((c, i) => {
      const t = unit(sub(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]))
      const ref: V3 = u ?? (Math.abs(t[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])
      const dot = ref[0] * t[0] + ref[1] * t[1] + ref[2] * t[2]
      u = unit(add(ref, t, -dot))
      const v = cross(t, u)
      return Array.from({ length: n }, (_, k) => add(add(c, u!, (d / 2) * Math.cos((k / n) * TAU)), v, (d / 2) * Math.sin((k / n) * TAU)))
    })
    p.loft(rings); p.cap(rings[rings.length - 1], true); p.cap(rings[0], false)
  }
  /** A closed bar, `w` across and `t` along `up`. */
  const bar = (p: Part, a: V3, b: V3, w: number, t = w, up?: V3) => {
    const d = unit(sub(b, a)), ref: V3 = up ?? (Math.abs(d[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1])
    const u = unit(cross(ref, d)), v = cross(d, u)
    const ring = (c: V3): V3[] => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as P2[]).map(([i, j]) => add(add(c, u, (i * w) / 2), v, (j * t) / 2))
    const A = ring(a), B = ring(b)
    p.loft([A, B]); p.cap(B, true); p.cap(A, false)
  }
  /** A turned solid about the mast. */
  const turned = (p: Part, prof: P2[], n: number) => {
    const rings = prof.map(([r, z]) => Array.from({ length: n }, (_, i) => at((-i / n) * 360, r, z)))
    p.loft(rings); p.cap(rings[rings.length - 1], true); p.cap(rings[0], false)
  }
  /** Quad seen from the side its normal should face (`out`). */
  const quad = (p: Part, a: V3, b: V3, c: V3, d: V3, out: V3) => {
    const n = cross(sub(b, a), sub(c, a))
    if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] > 0) p.quad(a, b, c, d); else p.quad(d, c, b, a)
  }
  const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
  const dir = (deg: number, s = 1): V3 => [Math.sin(deg * RAD) * s, Math.cos(deg * RAD) * s, 0]

  // ---- mast ------------------------------------------------------------------
  const M = detail ? 14 : 8
  turned(dark, [[0.55, -LIFT], [0.55, 0.12], [0.14, 0.12], [0.14, 0.35], [0.29, 1.15], [0.29, 39.2], [0.5, 39.35], [0.5, 39.55], [0.26, 39.95]], M)
  turned(steel, [[0.09, 39.8], [0.09, 41.45], [0.24, 41.5], [0.2, 41.8], [0.07, 41.85], [0.07, 42.15]], detail ? 8 : 5)

  // ---- weather vane: the green U, a rooster, broadside to the west -----------
  {
    // [north to south, up] in metres, traced off "Killesbergturm-03" and "-04"
    const z0 = 42.05, t = 0.07
    const pt = (s: P2, x: number): V3 => [x, -s[0], z0 + LIFT + s[1]]
    // split into convex-enough strips along the U
    const strips: P2[][] = [
      [[-0.4, 0.35], [-0.12, 0], [0.0, 0.33], [-0.2, 0.42]], [[-0.12, 0], [0.22, 0.02], [0.13, 0.5], [0.0, 0.33]], [[0.22, 0.02], [0.4, 0.22], [0.42, 0.98], [0.13, 0.5]],
      [[0.13, 0.5], [0.42, 0.98], [0.46, 1.14], [0.16, 1.14]], [[0.42, 0.98], [0.64, 1.02], [0.46, 1.14]],
      [[-0.62, 1.02], [-0.4, 0.35], [-0.2, 0.42], [-0.36, 0.85]], [[-0.98, 1.36], [-0.62, 1.02], [-0.36, 0.85], [-0.22, 1.3]],
      [[-0.98, 1.36], [-0.22, 1.3], [-0.2, 1.62], [-0.42, 1.95], [-0.62, 2.0], [-0.78, 1.72]],
      [[-1.33, 1.68], [-1.28, 1.52], [-0.98, 1.36], [-0.78, 1.72]], [[-0.98, 1.56], [-0.78, 1.72], [-1.05, 2.12], [-1.2, 1.95]],
    ]
    for (const s of strips) {
      const A = s.map((q) => pt(q, -t)), B = s.map((q) => pt(q, t))
      green.loft([B, A]); green.cap(A, true); green.cap(B, false)
    }
  }

  // ---- compression ring and the fan of ropes to the masthead -----------------
  {
    const R = 4.25, w = 0.26, h = 0.24, z = 33.6
    const loop = (r: number, zz: number) => Array.from({ length: 24 }, (_, i) => at(i * 15, r, zz))
    const a = loop(R - w / 2, z - h / 2), b = loop(R + w / 2, z - h / 2), c = loop(R + w / 2, z + h / 2), d = loop(R - w / 2, z + h / 2)
    for (let i = 0; i < 24; i++) {
      const j = (i + 1) % 24, o = dir(i * 15 + 7.5)
      quad(dark, a[i], a[j], b[j], b[i], DOWN); quad(dark, b[i], b[j], c[j], c[i], o); quad(dark, c[i], c[j], d[j], d[i], UP); quad(dark, d[i], d[j], a[j], a[i], dir(i * 15 + 7.5, -1))
    }
    const step = detail ? 30 : 45
    for (let q = detail ? 15 : 0; q < 360; q += step) tube(steel, [at(q, R, z), at(q, 0.4, 39.45)], detail ? 0.075 : 0.12)
  }

  // ---- the net ----------------------------------------------------------------
  {
    const d = detail ? 0.085 : 0.13, lv = detail ? NODE.map((_, i) => i) : [0, 2, 4, 6, 8, 9]
    for (let k = 0; k < 12; k++) for (const s of [1, -1]) {
      const a0 = 7.5 + 30 * k
      tube(steel, lv.map((i) => at(a0 + s * 7.5 * i, i ? NETR[i] : 10.45, i ? NODE[i] : ground(a0) + 0.12)), d)
    }
    // foundation blocks
    for (let k = 0; k < 24; k += 2) {
      const a = 7.5 + 15 * k, g = ground(a)
      const p = at(a, 10.5, 0)
      bar(deck, [p[0], p[1], 0], [p[0], p[1], g + LIFT + 0.18], 0.46, 0.46, dir(a))
    }
  }

  // ---- platforms --------------------------------------------------------------
  const TH = detail ? 0.14 : 0.3, rim = dark
  const inside = (a: number, d: (typeof DECKS)[0]) => { const q = (((a - d.from) % 180) + 180) % 180; return q < d.to - d.from }
  for (const d of DECKS) {
    const edge = d.r + 0.06
    // one wedge per 15 degrees between the net's nodes; the cut-outs' wedges stop short
    const half = 15
    const wedge: { a: number; b: number; r: number }[] = []
    for (let a = 7.5; a < 367; a += half) wedge.push({ a, b: a + half, r: inside(a + 1, d) ? d.cut : edge })
    const beam = 0.26 // depth of the edge channel
    wedge.forEach((w, i) => {
      const { a, b, r } = w, m = (a + b) / 2
      quad(floor, at(a, d.eye, d.z), at(b, d.eye, d.z), at(b, r, d.z), at(a, r, d.z), UP)
      quad(deck, at(a, d.eye, d.z - TH), at(b, d.eye, d.z - TH), at(b, r, d.z - TH), at(a, r, d.z - TH), DOWN)
      quad(rim, at(a, r, d.z), at(b, r, d.z), at(b, r, d.z - TH), at(a, r, d.z - TH), dir(m))
      quad(rim, at(a, d.eye, d.z), at(b, d.eye, d.z), at(b, d.eye, d.z - TH), at(a, d.eye, d.z - TH), dir(m, -1))
      const n = wedge[(i + 1) % wedge.length]
      if (n.r !== r) {
        const lo = Math.min(n.r, r), hi = Math.max(n.r, r)
        quad(rim, at(b, lo, d.z), at(b, hi, d.z), at(b, hi, d.z - TH), at(b, lo, d.z - TH), dir(b + (n.r < r ? 90 : -90)))
        if (detail) bar(dark, at(b, lo - 0.05, d.z - 0.07), at(b, hi, d.z - 0.07), 0.12, beam)
      }
      // edge channel, a little proud of the plate
      if (detail) bar(dark, at(a, r, d.z - 0.07), at(b, r, d.z - 0.07), 0.12, beam)
    })
    if (detail) {
      // radial beams under the plate, the eye's ring, and spokes that hold the mast
      for (let a = 7.5; a < 367; a += 15) {
        if ((a - d.from) % 180 === 0 || (a - d.to) % 180 === 0) continue
        const r = Math.max(wedge[Math.round((a - 7.5) / 15) % 24].r, wedge[(Math.round((a - 7.5) / 15) + 23) % 24].r)
        bar(deck, at(a, d.eye + 0.02, d.z - 0.2), at(a, r - 0.1, d.z - 0.2), 0.11, 0.2)
      }
      for (let k = 0; k < 24; k += d.eye > 2 ? 1 : 2) bar(dark, at(k * 15 + 7.5, d.eye, d.z - 0.09), at((k + (d.eye > 2 ? 1 : 2)) * 15 + 7.5, d.eye, d.z - 0.09), 0.1, 0.3)
    }
    for (let k = 0; k < (detail ? 8 : 4); k++) {
      const a = (k * 360) / (detail ? 8 : 4) + 22.5
      bar(steel, at(a, 0.2, d.z - 0.16), at(a, d.eye * Math.cos(7.5 * RAD) - 0.01, d.z - 0.16), detail ? 0.1 : 0.16, 0.2)
    }
  }

  // ---- stairs -----------------------------------------------------------------
  const WIDE = 1.1, GAP = 0.42
  DECKS.forEach((d, f) => {
    const z0 = f ? DECKS[f - 1].z : 0, z1 = d.z
    // equal steps: the angle gained per metre climbed goes as 1 / radius
    const n = 96, acc = [0]
    const rt = (z: number) => net(z) - GAP + (f ? 0 : 0.2 * Math.max(0, 1 - z / 5))
    for (let i = 0; i < n; i++) acc.push(acc[i] + 1 / rt(z0 + ((i + 0.5) / n) * (z1 - z0)))
    const ang = (z: number) => START[f] + (d.to - START[f]) * (lerp(((z - z0) / (z1 - z0)) * n, acc.map((_, i) => i), acc) / acc[n])
    for (const side of [0, 180]) {
      const P = (z: number, in_: number, dz = 0): V3 => at(ang(Math.min(z1, Math.max(z0, z))) + side, rt(z) - in_, z + dz)
      const steps = f === 3 ? 39 : 45, rise = (z1 - z0) / steps
      if (detail) {
        const seg = f ? 16 : 12
        const Z = Array.from({ length: seg + 1 }, (_, i) => z0 + ((z1 - z0) * i) / seg)
        // the outer tube, carried on along the platform's edge past the landing
        const out = Z.map((z) => P(z, 0, -0.12))
        out[seg] = at(d.to + side, d.r + 0.02, d.z - 0.1)
        const on = [15, 30].map((q) => at(d.to + side + q, d.r + 0.12, d.z - 0.1))
        if (!f) out[0] = at(START[0] + side, rt(0), ground(START[0] + side) - 0.1)
        tube(steel, [...out, ...on], 0.24, 6)
        // the inner plate
        for (let i = 0; i < seg; i++) bar(steel, P(Z[i], WIDE, -0.12), P(Z[i + 1], WIDE, -0.12), 0.07, 0.3)
        // open steps
        for (let k = 1; k < steps; k++) {
          const z = z0 + k * rise, g = 0.15 / (rt(z) - WIDE / 2) / RAD, a = ang(z) + side
          const c = [at(a - g, rt(z) - 0.08, z), at(a + g, rt(z) - 0.08, z), at(a + g, rt(z) - WIDE + 0.02, z), at(a - g, rt(z) - WIDE + 0.02, z)]
          const lo = c.map((q): V3 => [q[0], q[1], q[2] - 0.06])
          quad(dark, c[0], c[1], c[2], c[3], UP); quad(dark, lo[0], lo[1], lo[2], lo[3], DOWN)
          quad(dark, c[0], c[3], lo[3], lo[0], sub(c[0], c[1])); quad(dark, c[1], c[2], lo[2], lo[1], sub(c[1], c[0]))
          quad(dark, c[0], c[1], lo[1], lo[0], dir(a)); quad(dark, c[3], c[2], lo[2], lo[3], dir(a, -1))
        }
        // guards: posts and a rope inside, a rope outside
        const rail = f ? 16 : 12
        const RZ = Array.from({ length: rail + 1 }, (_, i) => z0 + ((z1 - z0) * i) / rail)
        for (const z of RZ.slice(f ? 1 : 0, -1)) bar(steel, P(z, WIDE, -0.1), P(z, WIDE, 1.05), 0.07)
        tube(steel, RZ.map((z) => P(z, WIDE, 1.05)), 0.06)
        tube(steel, RZ.map((z) => P(z, -0.2, 1.05)), 0.05)
      } else {
        // one closed ramp the depth of tube and steps
        const seg = 10
        const rings = Array.from({ length: seg + 1 }, (_, i) => {
          const z = z0 + ((z1 - z0) * i) / seg, lo = i === 0 && !f ? ground(START[0] + side) - 0.1 : z - 0.24
          const a = ang(z) + side, r = rt(z)
          return [at(a, r + 0.1, z), at(a, r - WIDE, z), at(a, r - WIDE, lo), at(a, r + 0.1, lo)]
        })
        steel.loft(rings); steel.cap(rings[seg], true); steel.cap(rings[0], false)
      }
    }
  })

  // ---- guards round the platforms and the floodlights under them ----------------
  if (detail) for (const d of DECKS) {
    const R = d.r + 0.1
    for (const side of [0, 180]) {
      // outside, from landing to cut-out, 1.1 m up on posts; the net's ropes hold it in between
      const arc: number[] = []
      for (let a = d.to; a <= d.from + 180.1; a += 15) arc.push(a + side)
      tube(steel, arc.map((a) => at(a, R, d.z + 1.1)), 0.06)
      arc.forEach((a) => bar(steel, at(a, R, d.z), at(a, R, d.z + 1.1), 0.06))
      // round the cut-out
      const c: V3[] = [at(d.from + side, R, d.z), at(d.from + side, (d.r + d.cut) / 2, d.z)]
      for (let a = d.from; a <= d.to + 0.1; a += 15) c.push(at(a + side, d.cut - 0.08, d.z))
      tube(steel, c.map((q) => add(q, UP, 1.1)), 0.06)
      c.slice(1).forEach((q) => bar(steel, q, add(q, UP, 1.1), 0.06))
    }
    // round the eye
    const eye = d.eye > 2 ? 24 : 8
    const ring = Array.from({ length: eye + 1 }, (_, i) => at((i / eye) * 360 + 7.5, d.eye + 0.1, d.z + 1.0))
    tube(steel, ring, 0.06)
    ring.slice(1).forEach((q, i) => { if (eye < 12 || i % 2) bar(steel, [q[0], q[1], d.z + LIFT], q, 0.06) })
  }
  for (const d of DECKS) for (let k = 0; k < 6; k++) {
    const a = k * 60 + 22.5 + 15, r = d.r * 0.72, z = d.z - 1.25
    if (detail) {
      bar(dark, at(a, r, z), at(a, r - 0.34, z + 0.1), 0.36, 0.14)
      tube(dark, [at(a, r - 0.17, z + 0.05), at(a, r - 0.17, d.z - TH)], 0.05)
      bar(lamp, at(a, r - 0.03, z + 0.11), at(a, r - 0.29, z + 0.18), 0.26, 0.05)
    }
  }
  for (let k = 0; k < (detail ? 4 : 0); k++) bar(k % 2 ? lamp : dark, at(k * 90 + 20, 0.28, 38.2), at(k * 90 + 20, 0.55, 38.2), 0.2, 0.3)

  // plate undersides and the beams below them, brightest round the six lamps
  const wash = ([x, y, z]: V3, n: V3) => {
    const h = z - LIFT, d = DECKS.find((q) => h < q.z + 0.1 && h > q.z - 0.5)
    if (!d || n[2] > 0.5) return 0
    const r = Math.hypot(x, y), a = Math.atan2(x, y) / RAD, off = Math.abs(((((a - 37.5) % 60) + 90) % 60) - 30) / 30
    return n[2] < -0.5 ? 1 - 0.12 * off - 0.1 * Math.min(1, Math.abs(r / d.r - 0.72) / 0.4) : 0.9
  }
  const mats: [Part, MaterialSpec][] = [
    [steel, finish('kbt-galvanised-steel', 0xb0b6b8)], [dark, finish('kbt-painted-steel', 0x596065)],
    [deck, { ...finish('kbt-deck-underside', 0xb5b0a3), floodlight: wash }], [green, finish('kbt-vane-green', 0x2f8468)],
    [floor, finish('kbt-floor-plate', 0x868d8f)], [lamp, finish('lamp-floodlight', 0xd8d6cc)],
  ]
  const used = mats.filter(([p]) => p.triangles)
  const file = `models/${ID}${detail ? '.detail' : ''}.glb`
  writeFileSync(file, writeGlb(NAME, used.map(([part, material]) => ({ part, material })), { name: NAME }))
  console.log(file, used.reduce((s, [p]) => s + p.triangles, 0))
}
build(false); build(true)
