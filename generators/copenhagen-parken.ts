/**
 * Parken, Copenhagen (Gert Andersson, 1990-92; retractable roof 2001; north-west
 * end rebuilt 2009): three concrete stands on leaning struts, three office towers
 * in the corners, a glass office end, and a moving roof under arched trusses.
 * bun generators/copenhagen-parken.ts
 *
 * Frame: anchor 55.702671675 N, 12.572352175 E, the centre of OSM's pitch;
 * bearing 313, so +y is the north-west (D) stand and -x faces Oster Alle;
 * elevation 0. The outline is OSM relation 27541 (way 26263036). It has no
 * building:part inside it.
 *
 * PUBLISHED: built 1990-92, moving roof 2000-01, D stand torn down from December
 * 2007 and reopened 2009, pitch 105 x 68 m (Wikipedia en and da, CC BY-SA 4.0).
 * OSM: height 30.
 *
 * MEASURED: the cameras of four aerial photographs (Denmark_copenhagen_parken...,
 * Faelledparken..., Parken_from_the_air_1 and _2) were solved together on OSM's
 * corners, misfit mostly under 6 px of 3840, about 0.5 m. They give the towers
 * 29.8 m, the sandstone blocks 15.2 m, the roof 33.8 m, its lip 31.2 m and
 * 3.7 m out, the roof opening, the moving roof 38.5 m and its trusses 47.2 m, the
 * struts, the bays, the window rows and the notches in the towers. The glass
 * offices come from Parken_05 (one camera, looser: about 1 m), the tiers of the
 * SE, SW and NE stands from FC_Kobenhavn_-_Randers_FC (about 1 m).
 *
 * ESTIMATED: the depth and rake of the D stand's two tiers (about 1.5 m), the seats'
 * aisles and stair heads, the lattice masts, the depth of the scoreboards, the
 * plant on the towers, the glazing divisions finer than a bay.
 *
 * PLAIN BECAUSE NO PHOTO SHOWS THEM: the walls between the offices and the ends of the
 * long stands (drawn as dark glass), the inner walls of the west tower. The
 * north-east stand is the south-west one mirrored: Parken_05 (2021) shows its northern half
 * and it agrees; the southern half of its base, once hidden by a hall now gone, was not seen close.
 *
 * STATE: the moving roof is drawn open, parked over the north-west end, as in 2018,
 * 2023, 2025 and 2026; in the pictures of December 2023 a pale membrane is closed over the pitch.
 *
 * EXTENT: the three towers and the glass offices stand wall to wall with the stands above
 * ground, inside the one OSM outline, so they belong. The office across Oster
 * Alle (way 114114413), Osterbro Stadion's grandstand (way 41501680) and the stair
 * north-east of the base (way 652960222, about 7 m clear) stand apart and are left out.
 * LEFT OUT too: names, crests, posters, the pitch, the brown planting on the
 * sandstone blocks (roof grey here), floodlight lamps (the six materials are used up).
 *
 * TERRAIN: Mapterhorn's street is 0.6 to 1.4 m above its pitch, rising to the north-west, with no false hole. Heights count from
 * the street line FOOT over y = 0; street() lifts the doors with the ground.
 *
 * NIGHT: after Outside_Parken_15-10-2026.jpg: strip windows and bays lit, stone and
 * sandstone washed by floodlights. The lip glows blue there; here it is window glow.
 *
 * Photographs, all Wikimedia Commons (https://commons.wikimedia.org/wiki/...):
 *   File:Denmark_copenhagen_parken_stadium.jpg (Arne Müseler, CC BY-SA 3.0 de)
 *   File:F%C3%A6lledparken_og_Parken_stadion_aerial.jpg (Stig Nygaard from Copenhagen, Denmark, CC BY 2.0)
 *   File:Parken_from_the_air_1.JPG (Thue C. Leibrandt, CC BY-SA 3.0)
 *   File:Parken_from_the_air_2.JPG (Thue C. Leibrandt, CC BY-SA 3.0)
 *   File:Parken_05.jpg (Leif Jørgensen, CC BY-SA 4.0)
 *   File:FC_K%C3%B8benhavn_-_Randers_FC,_5_August_2023.jpg (Thomas Dahlstrøm Nielsen, CC BY-SA 4.0)
 *   File:FC_K%C3%B8benhavn_-_Randers_FC,_5_August_2023_(b).jpg (Thomas Dahlstrøm Nielsen, CC BY-SA 4.0)
 *   File:Inside_Parken_after_match_15-10-2026.jpg (Quinntropy, CC BY-SA 4.0)
 *   File:Outside_Parken_15-10-2026.jpg (Quinntropy, CC BY-SA 4.0)
 *   File:2023_12_27_arne_mueseler_09_52_05_00019_(53428385798).jpg (Arne Müseler from Salzburg, AT, CC BY-SA 2.0)
 *   File:Parken_Copenhagen.jpg (kallerna, CC BY-SA 4.0)
 *   File:C-Tribunen_set_fra_%C3%98stre_Alle,_inden_kampen_FC_K%C3%B8benhavn_-_Randers_FC,_5_August_2023.jpg (Thomas Dahlstrøm Nielsen, CC BY-SA 4.0)
 *   File:Parken_04.jpg (Leif Jørgensen, CC BY-SA 4.0)
 *   File:Parken_03.JPG (Leif Jørgensen, CC BY-SA 4.0)
 *   File:Parken_02.JPG (Leif Jørgensen, CC BY-SA 4.0)
 *   File:Parken_01.JPG (Leif Jørgensen, CC BY-SA 4.0)
 *   File:20210902_Parken_Kobenhavn_68_(51451950982).jpg (News Oresund, CC BY 2.0)
 *   File:Copenhagen_Parken_2011.jpg (Freepenguin, CC BY-SA 3.0)
 *   File:Coronavirus_-_FCK_Fanshop.jpg (Leif Jørgensen, CC BY-SA 4.0)
 *   File:Parken_-_March_2025.jpg (Kingbumle, CC0)
 *   File:Inside_Parken_before_match_15-10-2026.jpg (Quinntropy, CC BY-SA 4.0)
 *   File:Parken_Copenhagen_2011_c.jpg (Freepenguin, CC BY-SA 3.0)
 *   File:Per_Henrik_Lings_All%C3%A9_01.JPG (Leif Jørgensen, CC BY-SA 4.0)
 *   File:Per_Henrik_Lings_All%C3%A9_03.JPG (Leif Jørgensen, CC BY-SA 4.0)
 *   File:%C3%98ster_Alle_-_Parken.jpg (Pedro Cambra from London, United Kingdom, CC BY 2.0)
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, face, ship } from './copenhagen-rosenborg'

const BEARING = 313
/** The street line stands this far over y = 0 (the pitch-side ground); see Elevation in the header. */
const FOOT = 1
/** The drawn street over that line: it rises from the south-east front to the north-west one. */
const street = (x: number, y: number) => 0.66 * Math.max(0, (y + 95) / 195) ** 1.7 + (x > 70 ? 0.06 : 0)

/** A facade frame: u along it, z up, d out of it. */
class Fr {
  constructor(public o: XY, public t: XY, public n: XY, public L: number) {}
  at(u: number, z: number, d = 0): V3 { return [this.o[0] + this.t[0] * u + this.n[0] * d, this.o[1] + this.t[1] * u + this.n[1] * d, z] }
  dir(u: number, z: number, d: number): V3 { return [this.t[0] * u + this.n[0] * d, this.t[1] * u + this.n[1] * d, z] }
  rect(p: Part, u0: number, u1: number, z0: number, z1: number, d = 0, sg = 1) {
    face(p, [this.at(u0, z0, d), this.at(u1, z0, d), this.at(u1, z1, d), this.at(u0, z1, d)], this.dir(0, 0, sg))
  }
  /** A level rectangle at z. */
  flat(p: Part, u0: number, u1: number, d0: number, d1: number, z: number, sg = 1) {
    face(p, [this.at(u0, z, d0), this.at(u1, z, d0), this.at(u1, z, d1), this.at(u0, z, d1)], [0, 0, sg])
  }
  /** A side wall across the frame at u, facing sg. */
  side(p: Part, u: number, d0: number, d1: number, z0: number, z1: number, sg: number) {
    face(p, [this.at(u, z0, d0), this.at(u, z0, d1), this.at(u, z1, d1), this.at(u, z1, d0)], this.dir(sg, 0, 0))
  }
  /** Front, sides, top and (when it hangs) underside; no back. */
  box(p: Part, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, hang = false, top: Part | null = p) {
    this.rect(p, u0, u1, z0, z1, d1); this.side(p, u0, d0, d1, z0, z1, -1); this.side(p, u1, d0, d1, z0, z1, 1)
    if (top) this.flat(top, u0, u1, d0, d1, z1)
    if (hang) this.flat(p, u0, u1, d0, d1, z0, -1)
  }
  /** A band between two (d, z) lines, facing (d, z) = out. */
  slope(p: Part, u0: number, u1: number, a: XY, b: XY, out: XY) {
    face(p, [this.at(u0, a[1], a[0]), this.at(u1, a[1], a[0]), this.at(u1, b[1], b[0]), this.at(u0, b[1], b[0])], this.dir(0, out[1], out[0]))
  }
  /** A convex (d, z) section between u0 and u1: both sides, and the edges listed. */
  section(p: Part, u0: number, u1: number, poly: XY[], edges: number[], both = true) {
    if (both) { face(p, poly.map(([d, z]) => this.at(u0, z, d)), this.dir(-1, 0, 0)); face(p, poly.map(([d, z]) => this.at(u1, z, d)), this.dir(1, 0, 0)) }
    const c = poly.reduce((s, q) => [s[0] + q[0] / poly.length, s[1] + q[1] / poly.length], [0, 0])
    for (const i of edges) {
      const a = poly[i], b = poly[(i + 1) % poly.length], m: XY = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1]]
      const e: XY = [b[1] - a[1], a[0] - b[0]], s = e[0] * m[0] + e[1] * m[1] >= 0 ? 1 : -1
      this.slope(p, u0, u1, a, b, [e[0] * s, e[1] * s])
    }
  }
}

/** A square bar between two points, four sides. */
function bar(p: Part, a: V3, b: V3, w: number) {
  const t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...t), h = Math.hypot(t[0], t[1])
  const s: V3 = h < 1e-3 ? [w / 2, 0, 0] : [(-t[1] / h) * (w / 2), (t[0] / h) * (w / 2), 0]
  const r: V3 = [((t[1] * s[2] - t[2] * s[1]) / l), ((t[2] * s[0] - t[0] * s[2]) / l), ((t[0] * s[1] - t[1] * s[0]) / l)]
  const c = (q: V3): V3[] => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [q[0] + s[0] * i + r[0] * j, q[1] + s[1] * i + r[1] * j, q[2] + s[2] * i + r[2] * j] as V3)
  const A = c(a), B = c(b)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, m = [0, 1, 2].map((k) => (A[i][k] + A[j][k]) / 2 - a[k]) as V3
    face(p, [A[i], A[j], B[j], B[i]], m)
  }
}

// Heights over the street, from the photo survey (see the header).
const BASE = 15.2, RIDGE = 33.8, TOWER = 29.8
const IN = 46.8 // roof opening, x
const YS = -54.3, YN = 49.5 // roof opening, y

function build(detail: boolean) {
  const stone = new Part(), sand = new Part(), roof = new Part(), win = new Part(), white = new Part(), seats = new Part()
  const B = -FOOT

  // -------------------------------------------------- one of the three 1992 stands
  /** `back`: how far the end walls reach in; `front`: the first seat row (d). */
  function stand(w: Fr, n: number, back: [number, number], front: number) {
    const L = w.L, HW = 3.9, pitch = (L - 2 * HW) / (n - 1), c = Array.from({ length: n }, (_, i) => HW + i * pitch)
    const g = (u: number) => { const q = w.at(u, 0); return street(q[0], q[1]) }
    // base: sand cladding with the terrace on it
    w.rect(sand, 0, L, 3.25, BASE); w.rect(stone, 0, L, B, 3.25); w.side(sand, 0, -6, 0, B, BASE, -1); w.side(sand, L, -6, 0, B, BASE, 1)
    w.flat(roof, 0, L, -5, 0, BASE)
    for (let i = 0; i < n - 1; i++) {
      const a = c[i] + HW + 0.25, b = c[i + 1] - HW - 0.25, s = (b - a) / 3
      for (let k = 0; k < 3; k++) {
        const u0 = a + k * s + 0.18, u1 = a + (k + 1) * s - 0.18
        w.rect(win, u0, u1, 4.5, 11.1, 0.04); w.rect(win, u0, u1, 11.95, 13.2, 0.04)
        w.rect(roof, u0, u1, g(u0), 3.1, 0.04)
        if (detail) {
          for (const z of [6.1, 7.75, 9.4]) w.rect(roof, u0, u1, z - 0.07, z + 0.07, 0.09)
          w.rect(roof, (u0 + u1) / 2 - 0.06, (u0 + u1) / 2 + 0.06, 4.5, 11.1, 0.09)
        }
      }
      if (detail) {
        for (let k = 1; k < 3; k++) w.box(white, a + k * s - 0.16, a + k * s + 0.16, 4.35, 11.1, 0, 0.2)
        // terrace railing between the boxes
        w.box(roof, a, b, BASE + 0.95, BASE + 1.05, -0.35, -0.25, true)
        const m = Math.round((b - a) / 2.4)
        for (let k = 0; k <= m; k++) { const u = a + ((b - a) * k) / m; w.rect(roof, u - 0.05, u + 0.05, BASE, BASE + 0.95, -0.27) }
      }
    }
    // gates under the pilasters, and the pale canopy line over all the gates
    for (const u of c) w.rect(roof, u - HW + 0.7, u + HW - 0.7, g(u), 3.1, 0.04)
    if (detail) w.box(white, 0.2, L - 0.2, 3.25, 4.3, 0, 0.55, true); else w.rect(white, 0, L, 3.25, 4.3, 0.06)
    // the grey plant boxes over the pilasters
    for (const [i, u] of c.entries()) w.box(roof, u - HW - (i ? 0 : 0.08), u + HW + (i === n - 1 ? 0.08 : 0), 14.4, 18.4, -3.2, 0.3, true) // the outer ones clear of the end walls

    // glazing behind the columns, and the raked underside of the upper tier
    w.rect(win, 0, L, BASE, 24.5, -5)
    if (detail) {
      const m = Math.round(L / 3.6)
      for (let k = 1; k < m; k++) w.rect(roof, (L * k) / m - 0.08, (L * k) / m + 0.08, BASE, 24.4, -4.94)
      for (const z of [17.8, 20.4, 23]) w.rect(roof, 0, L, z - 0.08, z + 0.08, -4.93)
    }
    const RA: XY = [-5, 24], RB: XY = [1.5, 28.9], steps = detail ? 7 : 1
    if (!detail) w.slope(roof, 0, L, RA, RB, [1, -1])
    else for (let k = 0; k < steps; k++) {
      const a: XY = [RA[0] + ((RB[0] - RA[0]) * k) / steps, RA[1] + ((RB[1] - RA[1]) * k) / steps], b: XY = [RA[0] + ((RB[0] - RA[0]) * (k + 1)) / steps, RA[1] + ((RB[1] - RA[1]) * (k + 1)) / steps]
      w.slope(roof, 0, L, a, [b[0], a[1]], [0, -1]); w.slope(roof, 0, L, [b[0], a[1]], b, [1, 0])
    }
    // the leaning struts, a pair at every box
    const T = 0.62
    for (const [i, u] of c.entries()) for (const s of [-3.3, 3.3]) {
      if ((i === 0 && s < 0) || (i === n - 1 && s > 0)) continue
      w.section(stone, u + s - T, u + s + T, [[-4.95, BASE], [-3.3, BASE], [-3.3, 21.6], [-4.95, 24.04]], [1])
      w.section(stone, u + s - T, u + s + T, [[-4.95, 24.04], [-3.3, 21.6], [1.9, 26.9], [1.9, 28.3], [1.5, 28.9]], [1, 2])
    }
    // beam, the band under the lip and the sloped glazing over it
    w.box(stone, -0.3, L + 0.3, 27.3, 28.7, 1.2, 2.3, true)
    w.slope(roof, -0.3, L + 0.3, [2.2, 28.7], [3.7, 31.2], [1, -1])
    w.slope(win, -0.3, L + 0.3, [3.7, 31.2], [2.4, RIDGE - 0.25], [1, 0.4])
    w.slope(white, -0.3, L + 0.3, [2.4, RIDGE - 0.25], [2.4, RIDGE], [1, 0])
    if (detail) {
      w.box(white, -0.36, L + 0.36, 31.08, 31.32, 3.4, 3.85, true)
      const m = Math.round(L / 2.1)
      for (let k = 1; k < m; k++) w.slope(white, (L * k) / m - 0.06, (L * k) / m + 0.06, [3.77, 31.2], [2.47, RIDGE - 0.25], [1, 0.4])
      w.slope(white, -0.3, L + 0.3, [3.15, 32.45], [3.08, 32.6], [1, 0.4])
      for (let k = 1; k < m; k += 1) w.slope(stone, (L * k) / m - 0.12, (L * k) / m + 0.12, [2.26, 28.7], [3.76, 31.2], [1, -1])
    }
    // the inner face of that glazing, seen from the seats
    w.slope(win, 0, L, [-1.8, 29.8], [2.3, RIDGE - 0.3], [-1, 0.2])

    // ends: dark glazing over a stepped glass stair on a concrete fin
    const rake = (d: number) => 28.9 + (d - 1.5) * 0.75
    for (const [k, sg] of [[0, -1], [1, 1]] as [number, number][]) {
      const D = -back[k], u = k ? L : 0, e = u + sg * 0.3
      face(win, ([[2.4, RIDGE], [3.7, 31.2], [2.2, 28.7], [1.5, 28.9], [-16, rake(-16)], [D, rake(-16)], [D, RIDGE]] as XY[]).map(([d, z]) => w.at(e, z, d)), w.dir(sg, 0, 0))
      w.side(stone, e, D, -16, B, rake(-16), sg)
      if (detail) {
        for (let d = D + 2.6; d < 1; d += 2.6) w.side(roof, e + sg * 0.05, d - 0.07, d + 0.07, Math.max(rake(-16), rake(d) + 1), RIDGE, sg)
        for (let z = 16.4; z < 33; z += 2.6) w.side(roof, e + sg * 0.05, D, Math.min(2.6, 1.5 + (z - 29.6) / 0.75), z - 0.07, z + 0.07, sg)
        w.side(white, e + sg * 0.09, D, 2.4, RIDGE - 0.3, RIDGE, sg)
      }
      const u0 = Math.min(u - sg * 0.6, u + sg * 0.8), u1 = Math.max(u - sg * 0.6, u + sg * 0.8)
      w.section(stone, u0, u1, [[-16, B], [-3.3, B], [-3.3, rake(-3.3)], [-16, rake(-16)]], [1, 3])
      w.section(stone, u0, u1, [[-3.3, rake(-3.3)], [-3.3, 21.6], [1.9, 26.9], [1.9, 28.3], [1.5, 28.9]], [1, 2])
      // the stair: a pale stepped strip
      const m = detail ? 13 : 1, H = 1.5
      for (let q = 0; q < m; q++) {
        const d0 = -16 + (16.6 * q) / m, d1 = -16 + (16.6 * (q + 1)) / m
        if (detail) { const s0 = Math.min(u + sg * 0.3, u + sg * 1.3); w.box(white, s0, s0 + 1, rake(d0) - 0.2, rake(d1) + H - 0.5, d0, d1, true); w.rect(white, s0, s0 + 1, rake(d0) - 0.2, rake(d1) + H - 0.5, d0, -1) }
        else w.section(white, u0, u1, [[d0, rake(d0)], [d1, rake(d1)], [d1, rake(d1) + H], [d0, rake(d0) + H]], [2])
      }
      w.rect(stone, Math.min(u - sg * 0.6, e), Math.max(u - sg * 0.6, e), B, 33.4, D, -1)
      // the concrete wall beside the seats, seen from inside
      face(stone, ([[D, B], [-5, B], [-5, 27.4], [-1.8, 29.8], [2.2, 33.4], [D, 33.4]] as XY[]).map(([d, z]) => w.at(u - sg * 0.6, z, d)), w.dir(-sg, 0, 0))
    }

    // the seats: a lower tier, the glazed lounges behind it, and the upper tier with its walkway
    const a = 0.7, b = L - 0.7
    const LB: XY = [-20.3, 9.6]
    w.rect(stone, a, b, B, 1.5, front, -1)
    w.slope(seats, a, b, [front, 1.5], LB, [-1, 2])
    w.rect(win, a, b, LB[1], 12.6, LB[0], -1)
    w.flat(stone, a, b, -23.8, LB[0], 12.6, -1)
    w.rect(white, a, b, 12.6, 14.1, -23.8, -1)
    w.slope(seats, a, b, [-23.8, 14.1], [-14.6, 20.4], [-1, 2])
    w.rect(stone, a, b, 20.4, 21.4, -14.6, -1)
    w.slope(seats, a, b, [-14.6, 21.4], [-1.8, 29.8], [-1, 2])
    // aisles
    const m = detail ? 2 * (n - 1) : n - 1
    for (let k = 1; k < m; k++) {
      const u = a + ((b - a) * k) / m, h = detail ? 0.6 : 0.75
      w.slope(stone, u - h, u + h, [front, 1.62], [LB[0], LB[1] + 0.12], [-1, 2])
      w.slope(stone, u - h, u + h, [-23.8, 14.22], [-14.6, 20.52], [-1, 2])
      w.slope(stone, u - h, u + h, [-14.6, 21.52], [-1.8, 29.92], [-1, 2])
    }
    if (detail) for (let k = 0; k < m; k += 2) {
      // stair heads from the concourse, halfway up each tier
      const u = a + ((b - a) * (k + 1)) / m + (k % 4 ? -3.4 : 3.4)
      const box = (d: number, z: number) => { w.rect(win, u - 1.1, u + 1.1, z - 0.1, z + 1.3, d - 1.3, -1); w.flat(white, u - 1.4, u + 1.4, d - 1.3, d + 1.6, z + 1.35); w.side(white, u - 1.4, d - 1.3, d + 1.6, z - 0.6, z + 1.35, -1); w.side(white, u + 1.4, d - 1.3, d + 1.6, z - 0.6, z + 1.35, 1); w.rect(white, u - 1.4, u - 1.1, z - 0.6, z + 1.35, d - 1.31, -1); w.rect(white, u + 1.1, u + 1.4, z - 0.6, z + 1.35, d - 1.31, -1) }
      box((front + LB[0]) / 2, 5.6); box(-12.4, 22.9)
    }
  }
  const SW = new Fr([-80.8, -53], [0, 1], [-1, 0], 114.8), NE = new Fr([80.8, -53], [0, 1], [1, 0], 114.8), SE = new Fr([-40.2, -95], [1, 0], [0, -1], 77.4)
  stand(SW, 6, [27.5, 27.5], -37.3)
  stand(NE, 6, [27.5, 27.5], -37.3)
  stand(SE, 4, [30.7, 30.7], -40.5)

  // -------------------------------------------------- the roofs of the three stands, one deck round the opening
  {
    const Z = RIDGE, up: V3 = [0, 0, 1], dn: V3 = [0, 0, -1]
    const P = (x: number, y: number, z = Z): V3 => [x, y, z]
    const polys = (z: number, k = 1): V3[][] => [
      ...[-1, 1].flatMap((s) => [
        [P(s * 83.2, -53.4, z), P(s * 83.2, 62.2, z), P(s * IN, 62.2, z), P(s * IN, -53.4, z)],
      ]),
      [P(-40.6, -97.4, z), P(37.6, -97.4, z), P(37.6, YS, z), P(-40.6, YS, z)],
      [P(-53.3, -53.3, z), P(-40.5, -64.3, z), P(-40.5, YS, z), P(-IN, -53.3, z)],
      [P(53.3, -53.3, z), P(IN, -53.3, z), P(37.5, YS, z), P(37.5, -64.3, z)],
    ]
    for (const q of polys(Z)) face(roof, q, up)
    // underside, over the seats
    for (const s of [-1, 1]) face(roof, [P(s * 80, -52, 32), P(s * 80, 61, 32), P(s * IN, 61, 32), P(s * IN, -52, 32)], dn)
    face(roof, [P(-39, -94, 32), P(36, -94, 32), P(36, YS, 32), P(-39, YS, 32)], dn)
    // the white fascia round the opening
    const edge: XY[] = [[-IN, 61.8], [-IN, -52.2], [-42, YS], [42, YS], [IN, -52.2], [IN, 61.8]]
    for (let i = 0; i < edge.length - 1; i++) {
      const [a, b] = [edge[i], edge[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      const f = new Fr(a, [(b[0] - a[0]) / l, (b[1] - a[1]) / l], [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], l)
      f.rect(white, 0, l, 31.7, 34.7, 0); f.rect(white, 0, l, Z, 34.7, -0.4, -1); f.flat(white, 0, l, -0.4, 0, 34.7)
      if (detail && l > 20) {
        // the floodlight truss under the fascia, and the rail the moving roof runs on
        const n = Math.round(l / 5.2), D = -1.2
        bar(white, f.at(4, 29.4, D), f.at(l - 4, 29.4, D), 0.32)
        for (let k = 1; k < n; k++) { const u = 4 + ((l - 8) * k) / n, h = (l - 8) / n / 2; bar(white, f.at(u, 29.4, D), f.at(u - h, 31.9, D), 0.22); bar(white, f.at(u, 29.4, D), f.at(u + h, 31.9, D), 0.22) }
        if (i !== 2) { f.box(stone, 0, l, Z, Z + 0.35, -3.2, -2.6); f.rect(stone, 0, l, Z, Z + 0.35, -3.2, -1) }
        f.flat(stone, 2, l - 2, -7.9, -7.6, Z + 0.05)
      }
    }
    // plant units beside the opening
    const unit = (x: number, y: number, dx: number, dy: number, h = 2.7) => { const f = new Fr([x - dx / 2, y + dy / 2], [1, 0], [0, 1], dx); f.box(white, 0, dx, Z, Z + h, -dy, 0, false, null); f.rect(white, 0, dx, Z, Z + h, -dy, -1); const g = new Fr([x - dx / 2 - 0.15, y + dy / 2 + 0.15], [1, 0], [0, 1], dx + 0.3); g.box(roof, 0, dx + 0.3, Z + h, Z + h + 0.35, -dy - 0.3, 0); g.rect(roof, 0, dx + 0.3, Z + h, Z + h + 0.35, -dy - 0.3, -1) }
    for (const s of [-1, 1]) { unit(s * 52.6, 14.3, 2.8, 6.6); unit(s * 53.4, 7, 4.4, 6.6); unit(s * 52.6, -1.8, 2.8, 6.6); unit(s * 53.4, -8.6, 4.4, 6.0) }
    unit(-0.4, -66.4, 8, 3); unit(6.4, -66.9, 5.8, 4.2)
  }

  // -------------------------------------------------- glazed corners behind the south and east towers
  for (const s of [-1, 1]) {
    const a: XY = [s * 53.3, -53.3], b: XY = [s < 0 ? -40.5 : 37.5, -64.3], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    const n: XY = s < 0 ? [t[1], -t[0]] : [-t[1], t[0]], f = new Fr(a, t, n, l) // n points out, to the tower
    // The outer face stands right under the roof's edge, back to back with the inner one.
    for (const [g, d] of [[1, 0], [-1, 0]]) { f.rect(win, 0, l, 4.5, 33, d, g); f.rect(stone, 0, l, B, 4.5, d, g); f.rect(stone, 0, l, 33, RIDGE, d, g) }
    if (detail) {
      for (const [g, d] of [[1, 0.05], [-1, -0.05]]) { for (let k = 1; k < 7; k++) f.rect(roof, (l * k) / 7 - 0.07, (l * k) / 7 + 0.07, 4.5, 33, d, g); for (let z = 7.6; z < 33; z += 3.2) f.rect(roof, 0, l, z - 0.08, z + 0.08, d, g) }
      for (const u of [0.8, l - 0.8]) bar(white, f.at(u, B, -1.4), f.at(u, 33, -1.4), 1.1)
    }
    // the scoreboard hung in the corner
    const m = l / 2, back = (z0: number, z1: number, h: number) => { f.box(roof, m - h, m + h, z0, z1, -3.2, -2.5, true); f.rect(roof, m - h, m + h, z0, z1, -3.2, -1); f.rect(win, m - h + 0.4, m + h - 0.4, z0 + 0.4, z1 - 1, -3.25, -1) }
    if (detail) { back(14, 21.4, 5); back(6, 11.6, 3.6) }
  }

  // -------------------------------------------------- the 1992 corner towers with their sand-coloured wings
  const TOPS = [26.6, 23.2, 19.9, 16.5, 13.1, 9.9, 6.5], ROW = 1.3
  /** Rows of strip windows: every storey close up, pairs of storeys from afar. */
  function rows(f: Fr, u0: number, u1: number, tops: number[], d = 0.04, first = true) {
    const w = u1 - u0
    if (w < 1) return
    if (!detail) {
      const list: XY[] = first ? [[tops[0] - ROW, tops[0]]] : []
      for (let i = first ? 1 : 0; i < tops.length; i += 2) list.push([tops[Math.min(i + 1, tops.length - 1)] - ROW, tops[i]])
      const n = Math.max(1, Math.round(w / 6)), s = w / n, q = n > 1 ? 0.45 : 0
      for (const [z0, z1] of list) for (let k = 0; k < n; k++) f.rect(win, u0 + k * s + q, u0 + (k + 1) * s - q, z0, z1, d)
      return
    }
    const n = Math.max(1, Math.round(w / 2.9)), s = w / n
    for (const z of tops) {
      f.rect(roof, u0, u1, z - ROW - 0.08, z + 0.08, d - 0.015)
      for (let k = 0; k < n; k++) f.rect(win, u0 + k * s + 0.16, u0 + (k + 1) * s - 0.16, z - ROW, z, d + 0.03)
    }
  }
  /** A flat roof with, close up, its parapet; r in a frame's u and d. */
  function lid(f: Fr, u0: number, u1: number, d0: number, d1: number, z: number, wall: Part) {
    if (!detail) { f.flat(roof, u0, u1, d0, d1, z); return }
    const e = 0.5, q = z - 0.6
    f.flat(roof, u0 + e, u1 - e, d0 + e, d1 - e, q)
    f.flat(wall, u0, u1, d1 - e, d1, z); f.flat(wall, u0, u1, d0, d0 + e, z); f.flat(wall, u0, u0 + e, d0 + e, d1 - e, z); f.flat(wall, u1 - e, u1, d0 + e, d1 - e, z)
    f.rect(wall, u0 + e, u1 - e, q, z, d1 - e, -1); f.rect(wall, u0 + e, u1 - e, q, z, d0 + e, 1); f.side(wall, u0 + e, d0 + e, d1 - e, q, z, 1); f.side(wall, u1 - e, d0 + e, d1 - e, q, z, -1)
  }
  function wing(f: Fr, u0: number, u1: number, shop: XY) {
    // the four-storey block set against a tower's side
    const g = (u: number) => { const q = f.at(u, 0, 6); return street(q[0], q[1]) }
    f.box(sand, u0, u1, B, BASE, 0, 6, false, null); lid(f, u0, u1, 0, 6, BASE, sand)
    const o = new Fr(f.at(0, 0, 6).slice(0, 2) as XY, f.t, f.n, f.L), T = [12.8, 9.4, 6.3]
    rows(o, u0 + 1, u1 - 1.6, T, 0.04, false)
    o.rect(win, shop[0], shop[1], g(shop[0]) + 0.05, 4, 0.04)
    const e = new Fr(f.at(u0, 0, 0).slice(0, 2) as XY, f.n, [-f.t[0], -f.t[1]], 6); rows(e, 0.9, 5.6, T, 0.04, false)
    if (detail) for (let k = 0; k <= 6; k++) { const u = shop[0] + ((shop[1] - shop[0]) * k) / 6; o.rect(roof, u - 0.13, u + 0.13, g(u), 4, 0.09) }
  }
  function tower(c: XY, sx: number, sy: number, L1: number, L2: number, wings: boolean) {
    // f1 runs from the corner along y, facing out in x; f2 along x, facing out in y
    const f1 = new Fr(c, [0, -sy], [sx, 0], L1), f2 = new Fr(c, [-sx, 0], [0, sy], L2)
    const N0 = 6.3, N1 = 12.1, NT = 23.4, DP = 2.6
    for (const f of [f1, f2]) {
      const g = street(...(f.at(3, 0).slice(0, 2) as XY)), long = f.L > 20
      f.rect(stone, 0, N0, B, TOWER); f.rect(stone, N0, N1, NT, TOWER)
      if (long) f.rect(stone, N1, f.L, B, TOWER)
      // the tall glazed notch over the entrance
      f.rect(win, N0, N1, 4.7, NT, -DP); f.rect(win, N0, N1, B, 4.2, -DP); f.side(stone, N0, -DP, 0, B, NT, 1); f.side(stone, N1, -DP, 0, B, NT, -1); f.flat(stone, N0, N1, -DP, 0, NT, -1)
      f.rect(stone, N0, N1, 4.2, 4.7, -DP + 0.02)
      f.box(roof, N0 - 0.5, N1 + 0.5, 4.2, 4.65, -DP, 1.7, true)
      if (detail) {
        for (const u of [N0 + 1.45, N0 + 2.9, N0 + 4.35]) f.rect(stone, u - 0.09, u + 0.09, g, NT, -DP + 0.09)
        for (const z of TOPS.slice(1)) f.rect(roof, N0, N1, z - 2.6, z - 1.5, -DP + 0.05)
      }
      rows(f, 0.15, long ? f.L - 2.6 : f.L - 0.4, TOPS.slice(0, 1)); rows(f, 0.15, N0 - 0.7, TOPS.slice(1), 0.04, false)
      if (long) rows(f, N1 + 0.8, f.L - 2.6, TOPS.slice(1, 4), 0.04, false)
      // the corner shop front
      f.rect(win, 0.4, N0 - 0.5, g + 0.05, 4, 0.04)
      if (detail) { for (const u of [0.4, 1.9, 3.35, 4.8]) f.rect(white, u, u + 0.22, g, 4, 0.08); f.rect(white, 0.1, N0 - 0.3, 4, 4.9, 0.06) }
    }
    if (wings) {
      // an L of two wings round a glazed stair drum
      const W = 11.4, i1 = new Fr(f1.at(0, 0, -W).slice(0, 2) as XY, f1.t, [-sx, 0], L1), i2 = new Fr(f2.at(0, 0, -W).slice(0, 2) as XY, f2.t, [0, -sy], L2)
      i1.rect(stone, W, L1, B, TOWER); i2.rect(stone, W, L2, B, TOWER)
      f1.side(stone, L1, -W, 0, B, TOWER, 1); f2.side(stone, L2, -W, 0, B, TOWER, 1)
      rows(i1, 17, L1 - 1.5, TOPS.slice(0, 5)); rows(i2, 18, L2 - 1.5, TOPS.slice(0, 5))
      lid(f1, 0, L1, -W, 0, TOWER, stone); if (detail) lid(f2, W, L2, -W, 0, TOWER, stone); else f2.flat(roof, W, L2, -W, 0, TOWER)
      const o: XY = [c[0] - sx * 13.6, c[1] - sy * 13.6], R = 4.6, n = detail ? 10 : 6, pt = (k: number): XY => { const q = Math.PI * (-0.25 + (1.5 * k) / n) - Math.PI / 4; const u = Math.cos(q + Math.PI / 4), v = Math.sin(q + Math.PI / 4); return [o[0] - sx * R * u, o[1] - sy * R * v] }
      for (let k = 0; k < n; k++) { const [p, q] = [pt(k), pt(k + 1)], m: V3 = [(p[0] + q[0]) / 2 - o[0], (p[1] + q[1]) / 2 - o[1], 0]; face(win, [[...p, B], [...q, B], [...q, TOWER - 0.6], [...p, TOWER - 0.6]], m); face(white, [[...p, TOWER - 0.6], [...q, TOWER - 0.6], [...q, TOWER + 0.2], [...p, TOWER + 0.2]], m); face(roof, [[...p, TOWER + 0.2], [...q, TOWER + 0.2], [...o, TOWER + 0.2]], [0, 0, 1]) }
      // the drum's roof and rim closed on the side of the wings
      { const p = pt(n), q = pt(0), z = TOWER + 0.2; face(roof, [[...p, z], [...q, z], [...o, z]], [0, 0, 1]); face(white, [[...p, TOWER - 0.6], [...q, TOWER - 0.6], [...q, z], [...p, z]], [sx, sy, 0]) }
      // rooftop plant
      const hut = (x0: number, x1: number, y0: number, y1: number, h: number, p: Part) => { const f = new Fr([c[0] - sx * x0, c[1] - sy * y0], [-sx, 0], [0, sy], x1 - x0); f.box(p, 0, x1 - x0, TOWER - 0.6, TOWER + h, -(y1 - y0), 0); f.rect(p, 0, x1 - x0, TOWER - 0.6, TOWER + h, -(y1 - y0), -1) }
      hut(9.2, 14.6, 4.2, 9.2, 2, white); hut(24.6, 32, 5.4, 11, 2.3, white); hut(1, 11, 30.4, 34.1, 2.3, white)
      if (detail) { hut(16.5, 21.5, 7, 9.4, 1, roof); hut(4, 6.6, 15, 24, 1, roof); hut(19, 24, 3, 4.6, 0.8, roof) }
      wing(f1, 14.3, 34.2, [16, 26.5]); wing(f2, 12.3, 32.4, [18.6, 29.6])
    } else {
      f1.side(stone, L1, -L2, 0, B, TOWER, 1)
      lid(f1, 0, L1, -L2, 0, TOWER, stone)
      const f = new Fr([c[0] + 1, c[1] - 27.5], [1, 0], [0, 1], 9); f.box(white, 0, 9, TOWER - 0.6, TOWER + 1.7, -3.6, 0); f.rect(white, 0, 9, TOWER - 0.6, TOWER + 1.7, -3.6, -1)
      if (detail) { const g = new Fr([c[0] + 5, c[1] - 6], [1, 0], [0, 1], 4); g.box(roof, 0, 4, TOWER - 0.6, TOWER + 0.8, -3, 0); g.rect(roof, 0, 4, TOWER - 0.6, TOWER + 0.8, -3, -1) }
      wing(f1, 14.3, 34.2, [19, 30])
    }
  }
  tower([-74.8, -88.5], -1, -1, 34.5, 32.5, true)
  tower([74.8, -88.5], 1, -1, 34.5, 32.5, true)
  tower([-74.8, 100.8], -1, 1, 34.5, 12.1, false)

  // -------------------------------------------------- the glass office front of the north-west end (2009)
  {
    const NW = new Fr([75.7, 100.8], [-1, 0], [0, 1], 138.4), NX = new Fr([75.7, 100.8], [0, -1], [1, 0], 35.3)
    const X = (x: number) => 75.7 - x // u on NW of a model x
    const gl = street(0, 100.8)
    const FL = [25.3, 21.8, 18.35, 14.9, 11, 7.2, 3.6]
    /** White floor lines and a parapet over glass; `lo` where the lower floors are hidden by the frame. */
    const office = (f: Fr, u0: number, u1: number, lo: number) => {
      f.rect(win, u0, u1, lo, 28.7, 0); f.rect(white, u0, u1, 28.7, 30.4)
      const list = detail ? FL : FL.filter((_, i) => i % 2 === 1)
      for (const z of list) if (z > lo) { const h = detail ? 0.24 : 0.4; if (detail) f.box(white, u0, u1, z - h, z + h, 0, 0.16, true); else f.rect(white, u0, u1, z - h, z + h, 0.05) }
      if (detail) { const n = Math.round((u1 - u0) / 1.75); for (let k = 1; k < n; k++) { const u = u0 + ((u1 - u0) * k) / n, h = k % 3 === 0 ? 0.42 : 0.12; f.rect(roof, u - h, u + h, Math.max(lo, 3.8), 28.7, 0.05) } }
    }
    // north office block
    office(NW, 0, X(61), 3.6); office(NW, X(61), X(40), 14.9); office(NX, 0, 35.3, 3.6)
    for (const [f, u1] of [[NW, X(61)], [NX, 15.3]] as [Fr, number][]) { f.rect(roof, 0, u1, B, 3.6, 0); f.rect(win, 1, u1 - 0.8, gl + 0.1, 3.2, 0.05); if (detail) for (let u = 1; u < u1 - 1; u += 2.2) f.rect(white, u - 0.07, u + 0.07, gl, 3.2, 0.09) }
    NW.rect(roof, X(61), X(-62.7), B, 14.9, -0.02); NX.rect(roof, 15.3, 35.3, B, 3.6, 0)
    NX.side(roof, 35.3, -35.7, 0, B, 30.4, 1); lid(NX, 0, 35.3, -35.7, 0, 30.4, white)
    // west office
    office(NW, X(-38), X(-62.7), 13); lid(NW, X(-38), X(-62.7), -35.3, 0, 30.4, white); NW.rect(roof, X(-38), X(-62.7), 8, 30.4, -35.3, -1); NW.side(white, X(-62.7), -35.3, 0, 28, 30.4, 1)
    // the dark glazed links that close the gaps between the long stands and the offices
    for (const k of [-1, 1]) { const f = new Fr([k * 41, 61.8], [k, 0], [0, 1], 23), d = k < 0 ? 4.55 : 3.7; f.flat(roof, 0, 23, 0, d, 29.6); f.side(win, 0, 0, d, B, 29.6, -1); f.side(win, 0, 0, d, B, 29.6, 1); f.side(win, 23, 0, d, B, 29.6, 1) }
    // the long middle block: darker, with pale glass panels
    const M0 = X(38), M1 = X(-36)
    NW.rect(win, M0, M1, 13, 31.2, 0); NW.rect(white, M0, M1, 31.2, 32.6)
    lid(NW, X(40), X(-38), -27.8, 0, 32.6, white)
    NW.side(roof, X(40), -27.8, 0, 30.4, 32.6, -1); NW.side(roof, X(-38), -27.8, 0, 30.4, 32.6, 1)
    for (const [a, b] of [[X(40), X(37)], [X(-36), X(-38.6)]]) { NW.box(roof, a, b, 13, 33.4, -1, 0.6); NW.rect(roof, a, b, 32, 33.4, -1, -1) }
    for (const z of detail ? [28.6, 25.4, 22, 18.7] : [25.4, 18.7]) NW.rect(white, M0 + 1, M1, z - 0.13, z + 0.13, 0.07)
    if (detail) { const n = 42; for (let k = 1; k < n; k++) { const u = M0 + ((M1 - M0) * k) / n; NW.rect(roof, u - (k % 2 ? 0.3 : 0.14), u + (k % 2 ? 0.3 : 0.14), 15.2, 31.2, 0.05) } }
    for (const [x0, x1, z0, z1] of [[10.5, 28, 25.5, 31.2], [-13, -2, 18.8, 25.3], [-26, -17, 22, 28.5]]) NW.rect(white, X(x1), X(x0), z0, z1, 0.1)
    // the sand frame round the tall lobby glass, and the piers in it
    const FD = 2.2
    NW.box(sand, X(60.8), X(-62.7), 13.9, BASE, 0, FD, true)
    NW.box(sand, X(60.8), X(53), B, 13.9, 0, FD, false, null); NW.box(sand, X(-56), X(-62.7), B, 13.9, 0, FD, false, null)
    NW.rect(win, X(53), X(-56), gl + 0.3, 13.9, 0.12)
    for (const [a, b] of [[37, 31.5], [26, 19.5], [-34.5, -39], [-24, -29]]) NW.box(roof, X(a), X(b), B, 13.9, 0, 1, false, null)
    if (detail) { for (let u = X(53) + 2.4; u < X(-56); u += 2.4) NW.rect(roof, u - 0.07, u + 0.07, gl, 13.9, 0.18); for (const z of [4.2, 9.2]) NW.rect(roof, X(53), X(-56), z - 0.09, z + 0.09, 0.2) }
    NW.box(roof, X(17), X(-22), B, 4.3, 0, 4.2)
    // its return on the north-east side, in line with the stand's base
    const RD = 5.1
    NX.box(sand, 15.3, 39, 13.9, BASE, 0, RD, true); NX.box(sand, 15.3, 18.2, B, 13.9, 0, RD, false, null)
    NX.rect(win, 18.2, 38.2, 3.7, 13.9, RD - 0.5); NX.rect(roof, 18.2, 39, B, 3.7, RD - 0.5)
    if (detail) { for (let u = 20.2; u < 38; u += 2) NX.rect(roof, u - 0.07, u + 0.07, 3.7, 13.9, RD - 0.44); NX.rect(roof, 18.2, 38.2, 9, 9.18, RD - 0.43) }

    // --- the stand inside: red seats under the glazed balconies of the offices
    const IY = 73
    const I = new Fr([-40, IY], [1, 0], [0, -1], 80)
    // the wide telescopic lower tier, and the narrower fixed one over its back wall
    const tier = (u0: number, u1: number, d0: number, z0: number, d1: number, z1: number, base: number) => {
      I.rect(stone, u0, u1, base, z0, d0); I.slope(seats, u0, u1, [d0, z0], [d1, z1], [1, 2])
      for (const [u, g] of [[u0, -1], [u1, 1]]) face(stone, [I.at(u, base, d1), I.at(u, base, d0), I.at(u, z0, d0), I.at(u, z1, d1)], I.dir(g, 0, 0))
      const m = detail ? 8 : 4
      for (let k = 1; k < m; k++) { const u = u0 + ((u1 - u0) * k) / m; I.slope(stone, u - 0.6, u + 0.6, [d0, z0 + 0.12], [d1, z1 + 0.12], [1, 2]) }
    }
    tier(2, 78, 15, 1.2, 7, 7.2, B); tier(9, 71, 7, 9.2, 0, 13.2, 7.2)
    for (const [a, b, g] of [[2, 9, -1], [71, 78, 1]]) { I.flat(stone, a, b, 0, 7, 7.2); I.side(stone, g < 0 ? a : b, 0, 7, B, 7.2, g) }
    I.rect(win, 0, 80, B, 32.6, 0)
    for (const z of [13.8, 17.6, 21.8, 26.2, 30.6]) if (detail) I.box(stone, 0, 80, z - 0.35, z + 0.35, 0, z < 28 ? 1.8 : 0.3, true); else I.rect(stone, 0, 80, z - 0.6, z + 0.6, 0.05)
    if (detail) for (let u = 5; u < 80; u += 5) I.rect(roof, u - 0.12, u + 0.12, 13.2, 32.6, 0.05)
    for (const [x, s] of [[40, -1], [-40, 1]]) { const f = new Fr([x, 65.5], [0, 1], [s, 0], 7.5); f.rect(win, 0, 7.5, B, 30.4, 0); if (detail) for (const z of FL) f.rect(stone, 0, 7.5, z - 0.3, z + 0.3, 0.05) }
    for (const s of [-1, 1]) { const f = new Fr([s * 40, 65.5], [s, 0], [0, -1], 14); f.rect(win, 0, 14, B, 30.4, 0.06); if (detail) for (const z of FL) f.rect(stone, 0, 14, z - 0.3, z + 0.3, 0.12) }
  }

  // -------------------------------------------------- the moving roof parked over that end, and its arched trusses
  {
    const X0 = 49.5, X1 = 52.8, Y0 = YN, Y1 = 82.2, T = 38.5, q = 33.8
    face(roof, [[-X0, Y0 - 0.06, T], [X0, Y0 - 0.06, T], [X0, Y1, T], [-X0, Y1, T]], [0, 0, 1])
    face(roof, [[-X1, Y0, q], [X1, Y0, q], [X1, Y1, q], [-X1, Y1, q]], [0, 0, -1])
    face(white, [[-X1, Y0, q], [X1, Y0, q], [X0, Y0, T], [-X0, Y0, T]], [0, -1, 0])
    face(roof, [[-X1, Y1, 32], [X1, Y1, 32], [X1, Y1, q], [X0, Y1, T], [-X0, Y1, T], [-X1, Y1, q]], [0, 1, 0])
    face(roof, [[-47.4, Y0 - 0.06, 37.7], [47.4, Y0 - 0.06, 37.7], [47.4, Y0 - 0.06, T], [-47.4, Y0 - 0.06, T]], [0, -1, 0])
    for (const s of [-1, 1]) {
      face(white, [[s * X1, Y0, q], [s * X1, Y1, q], [s * X0, Y1, T], [s * X0, Y0, T]], [s, 0, 0.5])
      face(white, [[s * X1, 62.1, 30.4], [s * X1, Y1, 30.4], [s * X1, Y1, q], [s * X1, 62.1, q]], [s, 0, 0])
      face(win, [[s * 40, 65.6, 30.3], [s * X1, 65.6, 30.3], [s * X1, 65.6, q], [s * 40, 65.6, q]], [0, -1, 0]); face(win, [[s * 40, 65.6, 30.3], [s * 40, 73, 30.3], [s * 40, 73, q], [s * 40, 65.6, q]], [-s, 0, 0])
      face(roof, [[s * X1, Y1, 30.4], [s * 40, Y1, 30.4], [s * 40, Y1, 33], [s * X1, Y1, 33]], [0, 1, 0])
    }
    if (detail) { face(roof, [[-47.4, Y0 - 0.1, 33.8], [-47.1, Y0 - 0.1, 33.8], [-47.1, Y0 - 0.1, 37.7], [-47.4, Y0 - 0.1, 37.7]], [0, -1, 0]); face(roof, [[47.1, Y0 - 0.1, 33.8], [47.4, Y0 - 0.1, 33.8], [47.4, Y0 - 0.1, 37.7], [47.1, Y0 - 0.1, 37.7]], [0, -1, 0]) }
    // the glass slope between it and the west tower
    face(win, [[-66, 64, 30.6], [-66, 82, 30.6], [-X1, 82, 33.8], [-X1, 64, 33.8]], [-1, 0, 2])
    face(win, [[-66, 64, 30], [-X1, 64, 30], [-X1, 64, 33.8], [-66, 64, 30.6]], [0, -1, 0]); face(win, [[-66, 82, 30], [-X1, 82, 30], [-X1, 82, 33.8], [-66, 82, 30.6]], [0, 1, 0])

    const crest = (x: number) => 47.2 - 5.4 * (x / 46) ** 2, n = detail ? 18 : 10, S = 92 / n, w = detail ? 0.42 : 0.8
    for (const y of [54, 66, 79]) {
      const top = Array.from({ length: n + 1 }, (_, k): V3 => [-46 + S * k, y, crest(-46 + S * k)])
      for (let k = 0; k < n; k++) bar(white, top[k], top[k + 1], w * 1.15)
      const sides = detail ? [-1.9, 1.9] : [0]
      for (const d of sides) {
        const bot = Array.from({ length: n + 1 }, (_, k): V3 => [-46 - S / 2 + S * k + (k === 0 ? -1 : 0), y + d, T + 0.25])
        bot.push([46 + S / 2 + 1, y + d, T + 0.25])
        if (detail) for (let k = 0; k < bot.length - 1; k += 1) bar(white, bot[k], bot[k + 1], w * 0.8)
        for (let k = 0; k <= n; k++) { bar(white, bot[k], top[k], w * 0.75); bar(white, top[k], bot[k + 1], w * 0.75) }
      }
    }
    // the lattice masts it stands on, in the two corners of the opening
    for (const s of [-1, 1]) {
      const c: XY[] = [[s * 48.4, 62.2], [s * 51.8, 62.2], [s * 51.8, 65.3], [s * 48.4, 65.3]]
      for (const [x, y] of detail ? c : [c[0], c[3]]) bar(white, [x, y, B], [x, y, 33.8], 0.8)
      if (detail) for (let k = 0; k < 4; k++) for (const [i, j] of [[0, 3], [0, 1]]) { const z0 = B + 8.6 * k, z1 = z0 + 8.6, [p, r] = k % 2 ? [c[i], c[j]] : [c[j], c[i]]; bar(white, [...p, z0], [...r, z1], 0.3) }
    }
  }

  // -------------------------------------------------- the two ticket drums in front of the south-east stand
  for (const x of [-24.8, 21.6]) {
    const n = 8, r = 2.9, o: XY = [x, -97.4], pt = (k: number): XY => [o[0] + r * Math.cos((k / n) * 2 * Math.PI + 0.39), o[1] + r * Math.sin((k / n) * 2 * Math.PI + 0.39)]
    for (let k = 0; k < n; k++) { const [p, q] = [pt(k), pt(k + 1)]; face(roof, [[...p, B], [...q, B], [...q, 3.1], [...p, 3.1]], [(p[0] + q[0]) / 2 - o[0], (p[1] + q[1]) / 2 - o[1], 0]); face(stone, [[...p, 3.1], [...q, 3.1], [...o, 4.6]], [0, 0, 1]) }
  }

  for (const p of [stone, sand, roof, win, white, seats]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += FOOT
  // Night: lamps on the terrace edge wash the sand base and the foot of the towers.
  const wash = ([, , z]: V3, n: V3) => (Math.abs(n[2]) > 0.5 || z < 1 ? 0 : z < 17 ? 0.6 : 0.12)
  ship('Parken', detail ? 'copenhagen-parken.detail' : 'copenhagen-parken', [
    { part: stone, material: { ...finish('parken-limestone', 0xd8d3c8), floodlight: ([, , z], n) => (z < 14 && Math.abs(n[2]) < 0.5 ? 0.3 : 0) } },
    { part: sand, material: { ...finish('parken-sandstone', 0xd6c19c), floodlight: wash } },
    { part: roof, material: finish('parken-roof', 0x8d959b) },
    { part: win, material: PALETTE.window },
    { part: white, material: finish('parken-white', 0xf1f1ed) },
    { part: seats, material: finish('parken-seats', 0xb94a45) },
  ], { bearing: BEARING, osm: 'relation/27541', height: 47.9 }, detail ? 40000 : 6500, detail ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
