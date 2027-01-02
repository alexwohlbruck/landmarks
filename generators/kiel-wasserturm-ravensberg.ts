/**
 * Wasserturm Ravensberg, Niebuhrstrasse 5, Kiel (Rudolph Schmidt, 1896; flats since
 * 2015, with a ring of two storeys round its foot). Low and detail GLB.
 *
 *   bun generators/kiel-wasserturm-ravensberg.ts
 *
 * Sources: LoD2, DGM1 and DOP20 (GeoBasis-DE/LVermGeo SH, CC BY 4.0); OSM way/18896723
 * and its parts (ODbL); German Wikipedia (dates, architect); Wikimedia Commons:
 *   "Revensberg Wasserturm Luftbildaufnahme.jpg", Ichwarsnur, CC BY-SA 4.0 (from the air, 2019)
 *   "Kiel Wasserturm.jpg", Oberlausitzerin64, CC BY-SA 4.0 (2017)
 *   "Wasserturm Ravensberg nach dem Umbau zur Wohnnutzung.jpg", St.wolff, CC BY-SA 4.0 (2018)
 *   "Wasserturm(Kiel)-2025-09-msu--3801.jpg" and "...-3794.jpg", Matthias Suessen, CC BY-SA 4.0
 *   "Wasserturm Ravensberg im Herbst.jpg", Dr.Xos, CC0 (2025)
 *   "Wasserturm Ravensberg (04) (28877348426).jpg", Ruediger Stehn, CC BY-SA 2.0 (2016)
 *
 * Measured from LoD2 and OSM: radii of the ring's two ledges, tower, roof and lantern; the
 * ledges, rim, roof and lantern eaves. Counted: ten turrets, 36 degrees apart, on DOP20
 * (the photos alone fit ten or eleven); two arches and six corbels to a turret, ten sides
 * to the lantern. Solved from the 2017 and 2018 photos, scaled on LoD2: all other heights.
 * The spire's ball stands 34.6 m above the terrace round the tower; Wikipedia gives 34.
 * Estimated: depths of recesses and mouldings.
 *
 * The ring stands on a round garage (OSM way/1046837725) with a lawn for a roof. DGM1 cuts it
 * out as a building; its edge is the ground outside. Lawn, entrance and path were solved from the
 * 2019 aerial as level, about 42.2 above the sea: 1 m above the ground north-east, 2 m south-west.
 * Doubt: how the path comes down beyond the entrance is hidden by trees; the slope is invented.
 * The garage's corner over the car ramp, which lies 2.5 m lower, is cut off.
 *
 * Features: brick drum with twenty round-arched recesses, sixty corbels carrying the wider
 * tank storey, its white line, paired windows, ten turrets with round windows, slate cone
 * over a glazed set-back storey, ten-sided lantern, slate dome, copper spire; ring with two
 * bronze ledges, glazed flats, slanting fins and the deep entrance, on
 * the garage's lawn with its retaining wall.
 * Left out: garden terraces and hedges, the car ramp, furniture, small outside stairs, coats
 * of arms, chequer stones between the upper windows.
 * Night: lit windows only.
 *
 * Frame: y towards the entrance, bearing 18, anchor 10.12907 E 54.34122 N.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Face, type Hole, type P2, arch, ball, box, circle, face, faceAB, finishModel, plate, profile, pt, rect, triangulate, wall } from './kiel-nikolaikirche'

const B = -0.6 // the model's y = 0 in LoD2 heights
const CX = -0.55, CY = -0.75 // the tower's axis
const RAD = Math.PI / 180
const DECK = 9.3, DRUM = 12.9, RIM = 23.85, UP = 14.35 // terrace, lower and upper wall
const GATE = 10.9 // half the entrance's angle
const LAWN = 2.3 // the garage's green roof, level with the lower flats and the entrance
/** The garage's edge (OSM way/1046837725), anticlockwise; its corner over the car ramp, at the north-east, is cut off. */
const EDGE: P2[] = [[-5.09, 36.09], [-11.06, 33.24], [-16.94, 30.68], [-22.25, 27.12], [-26.82, 22.64], [-30.5, 17.41], [-33.16, 11.59], [-34.72, 5.39], [-35.12, -0.98], [-34.35, -7.34], [-32.43, -13.43], [-30.22, -17.59], [-34.79, -20.23], [-32.63, -23.66], [-30.08, -26.83], [-27.11, -29.76], [-23.81, -32.33], [-20.62, -28.27], [-15.37, -31.4], [-9.66, -33.55], [-3.66, -34.68], [2.45, -34.75], [8.48, -33.75], [14.24, -31.72], [19.56, -28.72], [24.28, -24.85], [28.25, -20.2], [31.35, -14.94], [33.48, -9.22], [34.59, -3.22], [34.63, 2.88], [33.61, 8.9], [31.56, 14.65], [28.54, 19.95], [25.08, 24.19], [20.99, 27.83], [16.91, 30.46], [19.3, 36.0]]

function build(detail: boolean) {
  const brick = new Part(), slate = new Part(), bronze = new Part(), white = new Part(), glass = new Part(), green = new Part()
  /** The face at `deg` (90 is the entrance side), `r` out from the axis. */
  const at = (deg: number, r: number): Face => face(CX + r * Math.cos(deg * RAD), CY + r * Math.sin(deg * RAD), Math.cos(deg * RAD), Math.sin(deg * RAD))
  const P = (deg: number, [r, z]: P2): V3 => [CX + r * Math.cos(deg * RAD), CY + r * Math.sin(deg * RAD), z]
  /** Turn a profile of (radius, height), going up outside and inwards on top, through the angles. */
  const turn = (mats: (Part | null)[], prof: P2[], degs: number[]) => {
    for (let k = 0; k + 1 < degs.length; k++) for (let i = 0; i + 1 < prof.length; i++) mats[i]?.quad(P(degs[k], prof[i]), P(degs[k + 1], prof[i]), P(degs[k + 1], prof[i + 1]), P(degs[k], prof[i + 1]))
  }
  /** A box closed at the back as well. */
  const block = (p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d1: number, d0: number) => {
    box(p, f, s0, s1, z0, z1, d1, d0); p.quad(pt(f, s1, z0, d0), pt(f, s0, z0, d0), pt(f, s0, z1, d0), pt(f, s1, z1, d0))
  }
  /** An upright between a floor and a soffit: front and sides only. */
  const post = (f: Face, w: number, z0: number, z1: number, d1: number, d0: number) => {
    slate.quad(pt(f, -w, z0, d1), pt(f, w, z0, d1), pt(f, w, z1, d1), pt(f, -w, z1, d1))
    slate.quad(pt(f, w, z0, d1), pt(f, w, z0, d0), pt(f, w, z1, d0), pt(f, w, z1, d1)); slate.quad(pt(f, -w, z0, d0), pt(f, -w, z0, d1), pt(f, -w, z1, d1), pt(f, -w, z1, d0))
  }
  const steps = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)
  const K = detail ? 6 : 3

  // ---- the garage: a lawn behind a low wall, and the path that comes up to the entrance
  const cut = [2, 4, 6, 8, 14, 19, 21, 23, 25, 27, 29, 31, 33, 35], edge = detail ? EDGE : EDGE.filter((_, i) => !cut.includes(i))
  const gateAt = (s: number, q: number): P2 => [CX + s * q * Math.sin(GATE * RAD), CY + q * Math.cos(GATE * RAD)]
  const W = gateAt(-1, 26), E = gateAt(1, 26), W2: P2 = [-5.36, 28], E2: P2 = [5.26, 28], E3: P2 = [7.51, 36.0], end: [P2, P2] = [[8.9, 41], EDGE[0]]
  const inner = steps(90 - GATE, -270 + GATE, detail ? 26 : 18).map((d): P2 => [CX + 22.8 * Math.cos(d * RAD), CY + 22.8 * Math.sin(d * RAD)])
  const up = (q: P2, z: number): V3 => [q[0], q[1], z]
  for (const [a, b, c] of triangulate([...edge, E3, E2, E, ...inner, W, W2])) green.tri(up(a, LAWN), up(b, LAWN), up(c, LAWN))
  const slopeZ = (q: P2) => LAWN - (q[1] - 28) * 0.0754 // the path's east side
  const side = (a: P2, b: P2, za: number, zb: number, top = LAWN) => white.quad(up(a, za), up(b, zb), up(b, top), up(a, top))
  for (let i = 0; i + 1 < edge.length; i++) side(edge[i], edge[i + 1], B, B)
  side(edge[edge.length - 1], E3, B, B); side(E3, E2, slopeZ(E3) - 0.1, LAWN - 0.1); side(W2, EDGE[0], LAWN - 0.1, 0.7)
  for (const [a, b, c] of triangulate([gateAt(-1, 17), gateAt(1, 17), E, E2, W2, W])) white.tri(up(a, LAWN), up(b, LAWN), up(c, LAWN))
  white.quad(up(W2, LAWN), up(E2, LAWN), up(end[0], 1.32), up(end[1], 0.85))
  white.quad(up(end[0], B), up(end[1], B), up(end[1], 0.85), up(end[0], 1.32)); white.quad(up(E3, B), up(end[0], B), up(end[0], 1.32), up(E3, slopeZ(E3)))
  if (detail) { // coping and railing along the wall
    const off = (q: number) => EDGE.map((a, i): P2 => {
      const p = EDGE[Math.max(0, i - 1)], n = EDGE[Math.min(EDGE.length - 1, i + 1)], u = [a[0] - p[0], a[1] - p[1]], v = [n[0] - a[0], n[1] - a[1]]
      const lu = Math.hypot(...u) || 1, lv = Math.hypot(...v) || 1, x = -(u[1] / lu + v[1] / lv), y = u[0] / lu + v[0] / lv, l = Math.hypot(x, y), k = u[0] || u[1] ? (v[0] || v[1] ? 2 / l : 1) : 1 // mitred
      return [a[0] + (x / l) * q * k, a[1] + (y / l) * q * k]
    })
    const strip = (part: Part, a: P2[], za: number, b: P2[], zb: number) => { for (let i = 0; i + 1 < a.length; i++) part.quad(up(a[i], za), up(a[i + 1], za), up(b[i + 1], zb), up(b[i], zb)) }
    const o = off(-0.08), c = off(0.4)
    strip(white, off(0), LAWN - 0.12, o, LAWN - 0.12); strip(white, o, LAWN - 0.12, o, LAWN + 0.14); strip(white, o, LAWN + 0.14, c, LAWN + 0.14)
    for (let i = 0; i + 1 < c.length; i++) white.quad(up(c[i + 1], LAWN - 0.05), up(c[i], LAWN - 0.05), up(c[i], LAWN + 0.14), up(c[i + 1], LAWN + 0.14))
    for (const k of [0, c.length - 1]) { const t = k ? 1 : -1, q = [up(o[k], LAWN - 0.12), up(c[k], LAWN - 0.12), up(c[k], LAWN + 0.14), up(o[k], LAWN + 0.14)]; if (t > 0) white.quad(q[0], q[1], q[2], q[3]); else white.quad(q[1], q[0], q[3], q[2]) }
    const r0 = off(0.13), r1 = off(0.19)
    for (const h of [0.6, 1.1]) { const z = LAWN + 0.14 + h; strip(slate, r0, z - 0.07, r0, z); strip(slate, r0, z, r1, z - 0.035); strip(slate, r1, z - 0.035, r0, z - 0.07) }
    for (let i = 0; i < EDGE.length; i++) for (const t of [0, 0.5]) {
      if (t && (i + 1 === EDGE.length || i % 2)) continue
      const a = off(0.16)[i], b = off(0.16)[Math.min(i + 1, EDGE.length - 1)], q: P2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      const f = i + 1 < EDGE.length ? faceAB(a, b) : faceAB(off(0.16)[i - 1], a); f.o = [q[0], q[1], 0]
      block(slate, f, -0.03, 0.03, LAWN + 0.1, LAWN + 1.22, 0.035, -0.035)
    }
  }

  // ---- the ring: two storeys of flats under bronze ledges, open at the entrance
  const ring = steps(90 + GATE, 450 - GATE, detail ? 56 : 22), gate = steps(90 - GATE, 90 + GATE, detail ? 4 : 2)
  turn([bronze, bronze, glass, bronze, bronze, bronze, bronze, glass, bronze], [[23.0, LAWN - 0.1], [23.0, 2.55], [22.2, 2.55], [22.2, 5.0], [23.9, 5.0], [24.4, 5.25], [23.4, 5.95], [19.6, 5.95], [19.6, 8.3], [20.9, 8.3]], ring)
  const all = [...ring, ...gate.slice(1).map((d) => d + 360)]
  turn([bronze], [[17.3, 8.3], [20.9, 8.3]], gate)
  turn([bronze, bronze, bronze], [[20.9, 8.3], [21.5, 8.6], [20.4, DECK], [DRUM - 0.3, DECK]], all)
  { // entrance: two slanting cheeks and a glazed wall between them
    for (const s of [-1, 1]) {
      const a = (90 + s * GATE) * RAD, f: Face = { o: [CX, CY, 0], u: [Math.cos(a), Math.sin(a), 0], n: [Math.sin(a), -Math.cos(a), 0] } // u is outwards, the normal clockwise
      const o: P2[] = [[17.2, LAWN - 0.05], [26.2, LAWN - 0.05], [24.75, 5.4], [21.6, 8.45], [17.2, 8.45]], d1 = s > 0 ? 0.3 : 0.25, d0 = d1 - 0.55
      plate(bronze, f, o, d1, d0)
      wall(bronze, { o: f.o, u: [-f.u[0], -f.u[1], 0], n: [-f.n[0], -f.n[1], 0] }, o.map(([q, z]): P2 => [-q, z]).reverse(), [], -d0)
    }
    const f = at(90, 17.4), w = 3.25
    wall(glass, f, rect(-w, w, LAWN - 0.05, 8.35)); box(slate, f, -w, w, 4.8, 5.05, 0.12); box(slate, f, -w, w, 7.95, 8.35, 0.12)
    for (const s of [-3.1, -1.05, 0, 1.05, 3.1]) box(slate, f, s - (s ? 0.08 : 0.05), s + (s ? 0.08 : 0.05), LAWN + 0.02, s ? 8 : 4.85, 0.14)
    if (detail) for (const s of [-2.1, 2.1]) box(slate, f, s - 0.05, s + 0.05, LAWN + 0.02, 8, 0.12)
  }
  const fins = [57.8, 90.5, 122, 153.8, 185, 216.5, 247.5, 278.8, 311.3, 343].map((b) => 108 - b)
  for (const d of fins) { // slanting fins, bearings from DOP20
    const f = at(d, 0), w = 1.05
    profile(bronze, f, -w, w, [[19.4, 5.85], [23.2, 5.85], [21.25, 8.5], [19.4, 8.42]], (i) => (i === 1 ? white : null))
    profile(bronze, f, -w, w, [[22.0, LAWN - 0.05], [26.0, LAWN - 0.05], [24.15, 5.16], [22.0, 5.08]], (i) => (i === 1 ? white : null))
  }
  if (detail) {
    const free = (d: number) => fins.every((q) => Math.abs(((d - q + 540) % 360) - 180) > 4.2) // no post beside a fin's wall
    for (const [r, z0, z1] of [[22.2, 2.55, 5.0], [19.6, 5.95, 8.3]]) {
      for (const [i, d] of ring.entries()) { if (i > 0 && i < 56 && free(d)) post(at(d, r), 0.07, z0, z1, 0.08, -0.1) }
      for (let i = 0; i < 56; i++) if (free((ring[i] + ring[i + 1]) / 2)) post(at((ring[i] + ring[i + 1]) / 2, r * Math.cos(3.05 * RAD)), 0.05, z0, z1, 0.08, -0.1)
    }
    for (const [r, z, d] of [[23.25, 5.95, ring], [20.35, DECK, all]] as [number, number, number[]][]) { // railings
      for (const h of [0.55, 0.98]) turn([slate, slate, slate], [[r + 0.03, z + h], [r + 0.03, z + h + 0.07], [r - 0.04, z + h + 0.035], [r + 0.03, z + h]], d.filter((_, i) => i % 2 === 0))
      for (let i = 0; i < d.length - (d === all ? 1 : 0); i += 2) block(slate, at(d[i], r), -0.04, 0.04, z - 0.1, z + 1.0, 0.05, -0.05)
    }
  }

  // ---- the drum: twenty flat bays, a stepped round-arched recess in each
  const half = DRUM * Math.tan(9 * RAD), FOOT = 16.35
  for (let i = 0; i < 20; i++) {
    const f = at(90 + i * 18, DRUM), holes: Hole[] = []
    const win: Hole = { ring: arch(0, 0.46, 10.75, 13.2, 0.62, detail ? 3 : 2), depth: 0.18, side: detail ? white : slate, back: glass }
    const small = [-0.42, 0, 0.42].map((s): Hole => ({ ring: arch(s, 0.12, 13.95, s ? 14.35 : 14.55, 0.12, 2), depth: 0.12, side: slate, back: glass }))
    if (detail) holes.push({ ring: arch(0, 1.3, DECK - 0.2, 14.05, 1.3, K), depth: 0.3, back: brick, holes: [
      { ring: arch(0, 0.78, 10.3, 14.05, 0.78, 5), depth: 0.18, back: brick, holes: [win, ...small] }] })
    else holes.push({ ring: arch(0, 1.3, DECK - 0.2, 14.05, 1.3, K), depth: 0.35, back: brick, holes: [win] })
    if (detail) for (const s of [-1, 0, 1]) holes.push({ ring: circle(s * 1.355, 17.4, 0.27, 10), depth: 0.2, side: slate, back: glass })
    wall(brick, f, rect(-half, half, DECK - 0.2, 18.95), holes)
    if (detail) {
      // archivolt, imposts, plinth and the window's bars
      const n = 7, o: P2[] = [...Array.from({ length: n + 1 }, (_, k): P2 => [1.74 * Math.cos((k * Math.PI) / n), 14.1 + 1.74 * Math.sin((k * Math.PI) / n)]), ...Array.from({ length: n + 1 }, (_, k): P2 => [-1.36 * Math.cos((k * Math.PI) / n), 14.1 + 1.36 * Math.sin((k * Math.PI) / n)])]
      plate(brick, f, o, 0.09)
      for (const s of [-1, 1]) { box(brick, f, s > 0 ? 1.3 : -half, s > 0 ? half : -1.3, 13.8, 14.1, 0.14); box(brick, f, s > 0 ? 1.3 : -half, s > 0 ? half : -1.3, DECK - 0.1, 9.85, 0.1) }
      const e = -0.3 - 0.18 - 0.18
      box(white, f, -0.03, 0.03, 10.75, 13.45, e + 0.07, e - 0.02); for (const z of [11.35, 11.95, 12.6]) box(white, f, -0.45, 0.45, z - 0.03, z + 0.03, e + 0.06, e - 0.02)
    }
  }
  // corbels, six to a turret, and the arches they carry
  for (let i = 0; i < 60; i++) {
    const f = at(87 + i * 6, 0), r = DRUM / Math.cos(3 * RAD) - 0.2
    if (!detail) { profile(brick, f, -0.2, 0.2, [[r, FOOT], [13.35, FOOT + 0.5], [14.3, 18.6], [r, 18.6]], (k) => (k > 1 ? null : brick)); continue }
    const w = 0.2
    profile(brick, f, -w, w, [[r, FOOT + 0.1], [13.3, FOOT + 0.35], [13.45, FOOT + 0.95], [13.75, FOOT + 1.0], [14.2, FOOT + 1.6], [14.2, 18.82], [r, 18.32]], (k) => (k > 4 ? null : brick))
    for (const [q, z] of [[13.42, FOOT + 0.38], [14.25, FOOT + 1.6]]) (q > 14 ? block : box)(bronze, f, -w - 0.04, w + 0.04, z - 0.09, z + 0.05, q, q - 0.65) // sandstone
    brick.quad(pt(f, -w, 18.3, 14.15), pt(f, w, 18.3, 14.15), pt(f, w, 18.3, 14.4), pt(f, -w, 18.3, 14.4)) // under the arch's foot
    // the arched front between this corbel and the next
    const g = at(90 + i * 6, 14.4 * Math.cos(3 * RAD)), h = 14.4 * Math.sin(3 * RAD), q = 4, c = h - 0.19
    const low: P2[] = Array.from({ length: q + 1 }, (_, k) => { const a = Math.PI - (k * Math.PI) / q; return [c * Math.cos(a), 18.3 + 0.42 * Math.sin(a)] })
    wall(brick, g, [[-h, 18.3], ...low, [h, 18.3], [h, 19.05], [-h, 19.05]])
    for (let k = 0; k < q; k++) brick.quad(pt(g, ...low[k], -0.45), pt(g, ...low[k + 1], -0.45), pt(g, ...low[k + 1]), pt(g, ...low[k]))
  }
  const round = steps(87, 447, detail ? 60 : 30)
  if (detail) turn([slate], [[DRUM - 0.1, 18.3], [14.4, 18.7]], round) // the vaults' shade behind the arches
  else turn([slate, brick], [[DRUM - 0.1, 18.2], [14.4, 18.55], [14.4, 19.05]], round)
  // the moulding with its white line, and the tiled slope over it
  turn([brick, bronze, bronze, white, white, slate], [[14.35, 19.0], [14.62, 19.02], [14.68, 19.3], [14.76, 19.3], [14.76, 19.5], [14.6, 19.5], [UP - 0.05, 20.0]], round)

  // ---- tank storey: per turret three flat bays with paired windows
  const WT = 1.2, tw = Math.asin(WT / 14.7) / RAD // half a turret, in metres and degrees
  const bays: [number, number][] = []
  for (let i = 0; i < 10; i++) for (let j = 0; j < 3; j++) { const span = (36 - 2 * tw) / 3; bays.push([90 + i * 36 + tw + (j + 0.5) * span, span]) }
  for (const [d, span] of bays) {
    const h = (span / 2) * RAD, r = UP * Math.cos(h), f = at(d, r), w = UP * Math.sin(h)
    wall(brick, f, rect(-w, w, 19.8, RIM), [-0.45, 0.45].map((s): Hole => ({ ring: arch(s, 0.22, 20.05, 21.25, 0.22, detail ? 3 : 2), depth: detail ? 0.18 : 0, side: white, back: glass })))
    if (!detail) continue
    // arched frieze and stepped band
    const n = 4, e = (2 * w) / n, o: P2[] = []
    for (let k = 0; k < n; k++) { const a = -w + k * e; o.push([a, 22.25], [a + e * 0.2, 22.25], [a + e * 0.32, 22.5], [a + e * 0.68, 22.5], [a + e * 0.8, 22.25]) }
    o.push([w, 22.25], [w, RIM], [-w, RIM]); plate(brick, f, o, 0.12)
    for (let k = 0; k < 3; k++) { const c = -w + (k + 0.5) * ((2 * w) / 3); box(brick, f, c - 0.13, c + 0.13, 22.95, 23.6, 0.24, 0.1) }
    box(brick, f, -w, w, 23.35, 23.65, 0.2, 0.1)
    for (const s of [-0.45, 0.45]) for (const z of [20.5, 21.0]) box(white, f, s - 0.21, s + 0.21, z - 0.025, z + 0.025, -0.12, -0.2)
  }
  if (!detail) turn([slate, brick], [[UP - 0.15, 22.7], [UP + 0.18, 22.75], [UP + 0.18, RIM]], round) // the frieze
  for (let i = 0; i < 10; i++) { // turrets
    const f = at(90 + i * 36, 14.72), top: P2[] = [[-WT, 19.75], [WT, 19.75], [WT, 24.45], [0.68, 24.45], [0.68, 24.95], [-0.68, 24.95], [-0.68, 24.45], [-WT, 24.45]]
    const niche: Hole[] = [
      { ring: circle(0, 22.0, 0.42, detail ? 12 : 6), depth: detail ? 0.12 : 0, side: white, back: glass },
      ...[-0.29, 0.29].map((s): Hole => ({ ring: rect(s - 0.19, s + 0.19, 20.1, 21.2), depth: detail ? 0.12 : 0, side: white, back: glass }))]
    plate(brick, f, top, 0, -1.0, detail ? [{ ring: arch(0, 0.62, 19.95, 21.95, 0.62, 5), depth: 0.3, side: slate, back: brick, holes: niche }] : niche)
    wall(brick, { o: f.o, u: [-f.u[0], -f.u[1], 0], n: [-f.n[0], -f.n[1], 0] }, top.map(([s, z]): P2 => [-s, z]).reverse(), [], 1.0)
    if (detail) {
      block(bronze, f, -0.74, 0.74, 24.9, 25.02, 0.07, -1.05); for (const s of [-1, 1]) block(bronze, f, s > 0 ? 0.72 : -WT - 0.06, s > 0 ? WT + 0.06 : -0.72, 24.4, 24.52, 0.07, -1.05)
      plate(slate, f, [[0, 23.15], [0.42, 23.6], [0, 24.05], [-0.42, 23.6]], 0.07)
      for (const s of [-0.95, 0.95]) box(brick, f, s - 0.14, s + 0.14, 21.6, 22.3, 0.14)
      box(white, f, -0.03, 0.03, 21.6, 22.4, -0.35, -0.44); box(white, f, -0.4, 0.4, 21.97, 22.03, -0.355, -0.44)
    }
  }
  // the parapet's coping, its inner side, the terrace behind it
  turn([slate, slate, slate, brick, bronze], [[UP - 0.1, RIM - 0.03], [UP + 0.28, RIM - 0.03], [UP + 0.28, RIM + 0.1], [13.75, RIM + 0.1], [13.75, 22.8], [11.0, 22.8]], steps(90, 450, detail ? 60 : 30))
  // ---- glazed storey and slate cone
  const N = detail ? 36 : 18, c40 = steps(90, 450, N)
  turn([glass, slate, slate, slate], [[11.15, 22.7], [11.15, 25.55], [11.75, 25.6], [11.75, 25.8], [3.3, 30.25]], c40)
  if (detail) for (const d of c40.slice(1)) post(at(d, 11.15), 0.06, 22.7, 25.6, 0.1, -0.1)

  // ---- lantern: ten sides, windows and round windows by turns
  const LR = 3.32
  for (let i = 0; i < 10; i++) {
    const f = at(90 + i * 36, LR), h = LR * Math.tan(18 * RAD)
    const g: Hole = i % 2 ? { ring: circle(0, 31.7, 0.42, detail ? 12 : 8), depth: detail ? 0.12 : 0, side: white, back: glass } : { ring: arch(0, 0.24, 31.0, 32.15, 0.24, detail ? 3 : 2), depth: detail ? 0.12 : 0, side: white, back: glass }
    wall(brick, f, rect(-h, h, 29.6, 33.2), [g])
    if (!detail) continue
    box(brick, at(108 + i * 36, LR / Math.cos(18 * RAD)), -0.16, 0.16, 29.6, 33.15, 0.1, -0.2)
    box(brick, f, -h, h, 30.35, 30.6, 0.08); box(white, f, -h, h, 32.85, 33.2, 0.14)
    if (i % 2) { box(white, f, -0.4, 0.4, 31.67, 31.73, -0.05, -0.14); box(white, f, -0.03, 0.03, 31.3, 32.1, -0.045, -0.14) }
  }
  const ten = steps(108, 468, 10)
  const dome: P2[] = [[3.3, 33.05], [4.0, 33.0], [4.0, 33.12], [3.6, 33.6], [3.35, 34.45], [2.95, 35.3], [2.3, 36.15], [1.5, 36.8], [0.85, 37.1]]
  turn(dome.map(() => slate), detail ? dome : dome.filter((_, i) => ![3, 5, 7].includes(i)), ten)
  turn([bronze, bronze, bronze, bronze, bronze], [[0.86, 37.0], [0.74, 38.0], [1.15, 38.05], [0.72, 38.8], [0.5, 40.5], [0.07, 43.8]], ten)
  if (detail) {
    for (let i = 0; i < 10; i++) { const f = at(90 + i * 36, 0.77); plate(slate, f, rect(-0.15, 0.15, 37.35, 37.9), 0.05, -0.1) }
    for (const d of [90, 180, 270, 360]) { const f = at(d, 0.55); plate(bronze, f, [[-0.2, 39.2], [0.2, 39.2], [0, 40.0]], 0.12, -0.25) }
  }
  ball(bronze, CX, CY, 43.85, 0.2, detail ? 8 : 6)
  { const f = face(CX, CY, 1, 0); block(bronze, f, -0.04, 0.04, 43.9, 45.2, 0.04, -0.04); if (detail) block(bronze, f, -0.45, 0.35, 44.6, 44.68, 0.03, -0.03) }

  const parts = [
    { part: brick, material: finish('ravensberg-brick', 0xb35c43) },
    { part: slate, material: finish('ravensberg-slate', 0x59616a) },
    { part: bronze, material: finish('ravensberg-bronze', 0x937464) },
    { part: white, material: finish('ravensberg-white', 0xdcd5c8) },
    { part: glass, material: PALETTE.window },
    { part: green, material: finish('ravensberg-lawn', 0x8b9f6c) },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= B
  finishModel('kiel-wasserturm-ravensberg', detail, parts, detail ? 40_000 : 6_500, detail ? 1_490_000 : 246_500)
}

if (import.meta.main) { build(false); build(true) }
