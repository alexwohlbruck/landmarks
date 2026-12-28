/**
 * Federal Building and U.S. Courthouse (1929-30, James A. Wetmore, Acting
 * Supervising Architect), 100 Otis Street, Asheville, North Carolina —
 * original procedural geometry, CC0-1.0.
 * bun generators/avl-us-courthouse.ts writes models/avl-us-courthouse.glb
 * (low) and .detail.glb (detail) from one builder. Uses `Face`, `band`,
 * `settle` and `save` from avl-city-hall.ts and the polygon kit in
 * chi-aon-center.ts.
 *
 * Map frame: x east, y north, z up, metres, before the bearing. Anchor
 * -82.55762 35.59463; bearing -122.4, so -y is the Otis Street front (it
 * looks east-north-east) and +x runs up the street, north-west. Elevation 0:
 * the site falls about 7 m to a service ramp behind; y = 0 is there.
 *
 * Identity, in order: the pale limestone front with a stepped centre, a tall
 * attic between two shouldered pavilions; the loggia of three deep, tall
 * openings with carved panels over them, up a broad flight of steps; the
 * blue-green metal hip roof behind a plain parapet; the tall window pairs
 * joined by pale blue-green spandrels; the bronze tripods by the steps.
 *
 * Evidence
 * - Name: GSA, "Federal Building and U.S. Courthouse, Asheville, NC", 100 Otis
 *   St, built 1930, James A. Wetmore, building NC0005AE
 *   https://www.gsa.gov/real-estate/historic-preservation/explore-historic-buildings/find-a-building/federal-building-and-us-courthouse-asheville-nc
 *   and the lettering over the doors (UNITED STATES / FEDERAL BUILDING / COURT
 *   HOUSE). Public Law 104-225 (1996) names it and the separate Veach-Baley
 *   Federal Building next door together the "Veach-Baley Federal Complex".
 *   OSM's name, "US District Courthouse", is not the official one.
 * - OSM: way/378540372, this building only; the walls stand on its outline.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m, read in this
 *   frame and moved 1.7 m onto the OSM outline; z in this code = NAVD88 -
 *   667.92, and `settle` moves all but the feet to the map's lowest ground.
 *   MEASURED: parapet 22.8, roof ridge 26.2, pavilions 24.2, attic 26.4, front
 *   panels 22.2, inner roofs 25.3, courtyard hall 24.6, low infill 14.7, dock
 *   13.1, chimney 28.9, landing 9.3, street 7.1.
 * - USGS NAIP orthophoto: the U plan, white inner roofs, roof colour.
 * - Photos (Wikimedia Commons), which set the front's bays and, scaled between
 *   the lidar heights, every sill and head (ESTIMATED to about 0.3 m):
 *   Carol M. Highsmith, public domain, "Exterior. Federal Building and U.S.
 *   Courthouse, Asheville, North Carolina" LCCN2014630xxx, three views, and
 *   the bas-relief and tripod close-ups; Warren LeMay, CC0, "Federal Building,
 *   Asheville, NC" 39778035133, 39778035683, 46690367052, 46743356331,
 *   46743356611, 46743377141 (2019); Stilfehler, CC BY-SA 4.0, "US District
 *   Court Asheville" (2019); Will Thomas, CC BY-SA 3.0, "National Climatic
 *   Data Center - panoramio" (2013), the only view of the north-west end and
 *   the back: its five bays, the side door, the brick courtyard and chimney.
 *   Page links are in the catalog entry.
 *
 * Doubts: no photo shows the long south-east side, facing the Veach-Baley
 * building; it repeats the north-west end's bays. The courtyard walls are
 * plain. The loading dock's openings are simplified. The carved panels are
 * reduced to raised shapes. No night photo: only windows are lit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, inset, walls, type XY } from './chi-aon-center'
import { Face, save, settle } from './avl-city-hall'

/** The map's lowest ground under the building, against the datum the heights here are read from. */
const SETTLE = -1.0
const AX = -0.7 // the front's axis of symmetry
const TOP = 22.8, RIDGE = 26.2, FLAT = 25.3, LAND = 9.3

type Line = { p: XY; d: XY } // the building is on the left of d
const line = (a: XY, b: XY): Line => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return { p: a, d: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] } }
const off = (l: Line, k: number): Line => ({ p: [l.p[0] - l.d[1] * k, l.p[1] + l.d[0] * k], d: l.d })
const meet = (a: Line, b: Line): XY => {
  const c = a.d[0] * b.d[1] - a.d[1] * b.d[0], t = ((b.p[0] - a.p[0]) * b.d[1] - (b.p[1] - a.p[1]) * b.d[0]) / c
  return [a.p[0] + a.d[0] * t, a.p[1] + a.d[1] * t]
}
const face = (a: XY, b: XY): { f: Face; h: number } => { // a wall seen from outside, a on the left
  const l = line(a, b)
  return { f: new Face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [l.d[1], -l.d[0]]), h: Math.hypot(b[0] - a[0], b[1] - a[1]) / 2 }
}

// OSM's outline, counter-clockwise, without the pavilions
const A0: XY = [-35.2, -11.0], A1: XY = [-32.6, -14.7], B: XY = [30.8, -14.7], C: XY = [38.2, 9.1], D: XY = [25.4, 13.1], F: XY = [-9.7, 24.1], G: XY = [-22.8, 28.1]
const front = line(A1, B), right = line(B, C), rearR = line(C, D), rearL = line(F, G), left = line(G, A0)
const YI = 1 // the inner wall of the front range
const inR: XY = [21.7, YI], inL: XY = [-17, YI]
const innerR = line(D, inR), innerL = line(inL, F), innerF = line(inR, inL)

function build(detail: boolean) {
  Face.lite = !detail
  const stone = new Part(), win = new Part(), green = new Part(), brick = new Part(), roof = new Part(), trim = new Part()
  const at = (p: XY, z: number): V3 => [p[0], p[1], z]
  /** A flat convex polygon, turned to face `d`. */
  const sheet = (p: Part, pts: V3[], d: V3) => {
    const u = pts[1].map((v, i) => v - pts[0][i]), w = pts[2].map((v, i) => v - pts[0][i])
    const s = (u[1] * w[2] - u[2] * w[1]) * d[0] + (u[2] * w[0] - u[0] * w[2]) * d[1] + (u[0] * w[1] - u[1] * w[0]) * d[2]
    p.cap(pts, s > 0)
  }
  const UP: V3 = [0, 0, 1]
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) => {
    const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    walls(p, r, z0, z1); cap(p, r, z1)
    if (bottom) cap(p, r, z0, false)
  }

  /** One opening: glass, and in the detail model its white frame, mullion and meeting rails. */
  const sash = (f: Face, t: number, w: number, z0: number, z1: number, out = 0) => {
    const h = w / 2
    f.panel(win, t - h, t + h, z0, z1, out + 0.05)
    if (!detail) return
    const b = 0.09
    for (const s of [-1, 1]) f.panel(trim, t + s * h - (s > 0 ? b : 0), t + s * h + (s > 0 ? 0 : b), z0, z1, out + 0.08)
    f.panel(trim, t - 0.06, t + 0.06, z0, z1, out + 0.08)
    const m = (z0 + z1) / 2
    for (const [a, c] of [[z0, z0 + b], [m - 0.05, m + 0.05], [z1 - b, z1]]) f.panel(trim, t - h + b, t + h - b, a, c, out + 0.07)
    f.box(stone, t - h - 0.1, t + h + 0.1, z0 - 0.18, z0, out, out + 0.12)
  }
  /** The two main storeys as one tall unit with its cast spandrel, the top storey, and the basement's light. */
  const bay = (f: Face, t: number, w: number, ground: number, out = 0, top = true) => {
    if (detail) { sash(f, t, w, 10.7, 13.95, out); sash(f, t, w, 15.5, 17.5, out) } else f.panel(win, t - w / 2, t + w / 2, 10.7, 17.5, out + 0.05)
    f.panel(green, t - w / 2, t + w / 2, 13.95, 15.5, out + (detail ? 0.05 : 0.09))
    if (detail) f.box(green, t - w / 2 + 0.25, t + w / 2 - 0.25, 14.25, 15.2, out + 0.05, out + 0.1)
    if (top) sash(f, t, w * 0.92, 19.35, 21.25, out)
    const foot = Math.max(7.3, ground + 0.25)
    if (foot < 8.7) sash(f, t, w * 0.9, foot, 9.1, out + 0.1)
  }

  // --- the outer walls: limestone, on a paler granite base --------------------
  const outer: [XY, XY][] = [[A1, [AX - 6, -14.7]], [[AX + 6, -14.7], B], [B, C], [C, D], [F, G], [G, A0], [A0, A1]]
  const CUT = 0.35
  outer.forEach(([a, b], i) => {
    const { f, h } = face(a, b)
    const s0 = -h, s1 = h
    f.panel(stone, s0, s1, 0, TOP - CUT, 0)
    // the parapet's softened edge
    stone.quad(f.P(s0, TOP - CUT), f.P(s1, TOP - CUT), f.P(s1, TOP, -CUT), f.P(s0, TOP, -CUT))
    if (i === 6) { bay(f, 0, 1.15, 6.2); if (detail) f.box(stone, s0, s1, 19.0, 19.25, 0, 0.12); f.box(trim, s0, s1, 0, 9.65, 0, 0.1); return }
    f.box(trim, s0, s1, 0, 9.65, 0, 0.1)
    f.box(stone, s0, s1, 18.95, 19.25, 0, 0.14)
    if (detail) for (const z of [7.4, 8.4]) f.panel(stone, s0, s1, z, z + 0.06, 0.115) // the base's courses
  })
  const wing = (a: XY, b: XY, x: number, w: number, g: number) => { const { f } = face(a, b); bay(f, x - f.c[0], w, g) }
  for (const k of [13.1, 17.8, 22.6, 27.4]) {
    wing(outer[0][0], outer[0][1], AX - k, 2.0, 6.4)
    wing(outer[1][0], outer[1][1], AX + k, 2.0, 8.4)
  }
  { // the north-west end: five bays, the door in the middle one
    const { f } = face(B, C)
    for (const t of [-9, -4.5, 4.5, 9]) bay(f, t, 2.0, 8.4)
    sash(f, 0, 2.0, 15.5, 17.5); sash(f, 0, 1.84, 19.35, 21.25)
    f.box(stone, -1.95, 1.95, 7.9, 14.1, 0, 0.3); f.box(stone, -1.2, 1.2, 14.1, 14.7, 0, 0.3)
    if (detail) f.box(stone, -0.9, 0.9, 13.0, 14.2, 0.3, 0.4)
    f.panel(win, -0.85, 0.85, 8.35, 12.5, 0.35)
    if (detail) { f.panel(trim, -0.04, 0.04, 8.35, 10.9, 0.38); f.box(trim, -0.85, 0.85, 10.9, 11.1, 0.35, 0.42) }
  }
  { // the south-east side, unphotographed: the same bays
    const { f, h } = face(G, A0), n = 9
    for (let i = 0; i < n; i++) bay(f, -h + (2 * h * (i + 0.5)) / n, 2.0, 4.6)
  }
  for (const [a, b, g] of [[C, D, 8.4], [F, G, 1.2]] as [XY, XY, number][]) { const { f } = face(a, b); for (const t of [-4.2, 0, 4.2]) bay(f, t, 1.9, g) }

  // --- the roofs ----------------------------------------------------------------
  {
    const e = 2, w = 7, d = 8.2
    const eF1 = meet(off(left, e), off(front, e)), eF2 = meet(off(front, e), off(right, e))
    const eR = meet(off(right, e), off(rearR, e)), iR = meet(innerR, off(rearR, e))
    const eL = meet(off(rearL, e), off(left, e)), iL = meet(innerL, off(rearL, e))
    const r1 = meet(off(left, w), off(front, d)), r2 = meet(off(right, w), off(front, d))
    const rR = meet(off(right, w), off(rearR, w)), rL = meet(off(left, w), off(rearL, w)), jL = meet(innerL, off(rearL, w))
    // the ledge behind the parapet's edge
    const q = (a: Line, b: Line) => meet(off(a, CUT), off(b, CUT))
    const a0 = meet(off(left, CUT), off(line(A0, A1), CUT)), a1 = meet(off(line(A0, A1), CUT), off(front, CUT))
    const b0 = q(front, right), c0 = q(right, rearR), g0 = q(rearL, left)
    const d0 = meet(innerR, off(rearR, CUT)), f0 = meet(innerL, off(rearL, CUT))
    for (const r of [[a1, b0, eF2, eF1], [b0, c0, eR, eF2], [c0, d0, iR, eR], [f0, g0, eL, iL], [g0, a0, eF1, eL], [a0, a1, eF1]]) sheet(stone, r.map((p) => at(p, TOP)), UP)
    // green slopes
    const slope = (lo0: XY, lo1: XY, hi1: XY, hi0: XY, z1 = RIDGE) => {
      sheet(green, [at(lo0, TOP), at(lo1, TOP), at(hi1, z1), at(hi0, z1)], UP)
      if (!detail) return
      // standing seams, every 1.5 m, running up the slope
      const L = line(lo0, lo1), len = Math.hypot(lo1[0] - lo0[0], lo1[1] - lo0[1]), n: XY = [-L.d[1], L.d[0]]
      const run = (hi0[0] - lo0[0]) * n[0] + (hi0[1] - lo0[1]) * n[1]
      const a = (hi0[0] - lo0[0]) * L.d[0] + (hi0[1] - lo0[1]) * L.d[1], c = len - ((hi1[0] - lo0[0]) * L.d[0] + (hi1[1] - lo0[1]) * L.d[1])
      for (let s = 0.75; s < len - 0.4; s += 1.5) {
        const k = Math.min(1, a > 0 ? s / a : 1, c > 0 ? (len - s) / c : 1) * 0.97
        const P = (o: number, t: number, h: number): V3 => [lo0[0] + L.d[0] * (s + o) + n[0] * run * t, lo0[1] + L.d[1] * (s + o) + n[1] * run * t, TOP + (z1 - TOP) * t + h]
        const u = 0.05
        green.quad(P(-u, 0, 0), P(0, 0, 0.14), P(0, k, 0.14), P(-u, k, 0)); green.quad(P(0, 0, 0.14), P(u, 0, 0), P(u, k, 0), P(0, k, 0.14))
      }
    }
    slope(eF1, eF2, r2, r1); slope(eF2, eR, rR, r2); slope(eL, eF1, r1, rL)
    sheet(green, [at(iL, TOP), at(eL, TOP), at(rL, RIDGE), at(jL, FLAT)], UP)
    sheet(green, [at(eR, TOP), at(iR, TOP), at(rR, RIDGE)], UP)
    sheet(green, [at(r2, RIDGE), at(rR, RIDGE), at(iR, TOP), at(inR, TOP)], UP)
    // white inner roofs
    roof.tri(at(r1, RIDGE), at(inL, FLAT), at(rL, RIDGE)); roof.tri(at(inL, FLAT), at(jL, FLAT), at(rL, RIDGE))
    roof.tri(at(r1, RIDGE), at(r2, RIDGE), at(inR, FLAT)); roof.tri(at(r1, RIDGE), at(inR, FLAT), at(inL, FLAT))
    sheet(roof, [at(r2, RIDGE), at(inR, FLAT), at(inR, TOP)], [1, 0, 0])
    // the brick courtyard walls
    sheet(brick, [at(D, 0), at(inR, 0), at(inR, TOP), at(d0, TOP), at(D, TOP - CUT)], [-1, 0.3, 0])
    sheet(brick, [at(inR, 0), at(inL, 0), at(inL, FLAT), at(inR, FLAT)], [0, 1, 0])
    sheet(brick, [at(inL, 0), at(F, 0), at(F, TOP - CUT), at(f0, TOP), at(iL, TOP), at(jL, FLAT), at(inL, FLAT)], [1, -0.3, 0])
  }

  // --- the courtyard: hall, link, infill, dock and chimney -----------------------
  const flat = (wall: Part, r: XY[], z: number) => {
    const i = inset(r, 0.35)
    walls(wall, r, 0, z); walls(wall, [...i].reverse(), z - 0.5, z)
    r.forEach((a, k) => { const j = (k + 1) % r.length; wall.quad(at(a, z), at(r[j], z), at(i[j], z), at(i[k], z)) })
    cap(roof, i, z - 0.5)
  }
  flat(brick, [[-5.3, YI], [15.7, YI], [15.7, 10.3], [-5.3, 10.3]], 25.1)
  flat(brick, [[-16.9, YI], [-5.3, YI], [-5.3, 9], [-14.4, 9]], 22.7)
  flat(stone, [[-16.9, YI], [21.6, YI], [24.4, 10.4], [17, 13.9], [-6.5, 20], [-10.9, 20]], 14.9)
  flat(stone, [[-13.3, 12.5], [25.2, 12.5], [26.9, 17.4], [8.6, 23.1], [8.9, 28], [-1.1, 28.8], [-2.3, 26.4], [-8.5, 28.4]], 13.3)
  { // chimney, with its shouldered head
    const c: XY[] = [[-8.4, 17], [-6.4, 17], [-6.4, 19], [-8.4, 19]]
    walls(brick, c, 12.5, 28.2); walls(roof, c, 28.2, 28.9, inset(c, 0.45)); cap(roof, inset(c, 0.45), 28.9)
    // the dock's glazed bays under a canopy
    const { f, h } = face([26.9, 17.4], [8.6, 23.1])
    f.box(stone, -h + 5.5, h - 0.4, 12.1, 12.5, 0, 1.8, true)
    for (let i = 0; i < 4; i++) f.panel(win, -h + 6 + i * 3.1, -h + 8.7 + i * 3.1, 8.5, 11.9)
    f.panel(win, -h + 1.6, -h + 3.6, 8.4, 11)
    if (detail) { // the fire escape on the south-east wing
      const g = face(inL, F)
      for (const z of [15.4, 19.4]) {
        g.f.box(roof, g.h - 6.4, g.h - 1.4, z, z + 0.15, 0, 1.5, true)
        g.f.box(roof, g.h - 6.4, g.h - 1.4, z + 1.0, z + 1.1, 1.4, 1.5, true)
        for (let i = 0; i < 4; i++) g.f.box(roof, g.h - 6.4 + i * 1.63, g.h - 6.3 + i * 1.63, z, z + 1.1, 1.4, 1.5)
        g.f.panel(win, g.h - 5.4, g.h - 4, z + 0.2, z + 2.3)
      }
      g.f.prism(roof, [[g.h - 6, 15.5], [g.h - 5.6, 15.5], [g.h - 1.9, 19.4], [g.h - 2.3, 19.4]], 0.7, 1.3, true)
    }
  }

  // --- the centre ----------------------------------------------------------------
  const FY = -17.1, PY = -16.6, WY = -13.6 // pavilion fronts, pier fronts, the loggia's back wall
  const S = (y: number) => new Face([AX, y], [0, -1])
  for (const s of [-1, 1]) {
    // pavilions, their corners cut back towards the attic
    const xs = [AX + s * 6, AX + s * 11.6].sort((a, b) => a - b), c = 0.6
    const r: XY[] = [[xs[0] + c, FY], [xs[1] - c, FY], [xs[1], FY + c], [xs[1], -11.2], [xs[0], -11.2], [xs[0], FY + c]]
    walls(stone, r, 0, 23.85); walls(stone, r, 23.85, 24.2, inset(r, 0.35)); cap(stone, inset(r, 0.35), 24.2)
    const f = S(FY), m = s * 8.8
    f.box(trim, m - 2.2, m + 2.2, 0, 9.65, 0, 0.1)
    bay(f, m, 1.9, s < 0 ? 7 : 8, 0, false)
    for (const k of [-0.72, 0.72]) sash(f, m + k, 0.8, 19.1, 21.2)
    // the carved shield
    if (detail) {
      f.box(stone, m - 0.85, m + 0.85, 22.0, 23.7, 0, 0.1)
      f.prism(trim, [[m, 22.05], [m + 0.45, 22.6], [m + 0.45, 23.4], [m - 0.45, 23.4], [m - 0.45, 22.6]], 0.1, 0.28)
      for (const k of [-0.7, 0.7]) f.box(stone, m + k - 0.12, m + k + 0.12, 22.1, 23.6, 0.1, 0.22)
    } else f.prism(trim, [[m, 21.95], [m + 0.6, 22.6], [m + 0.6, 23.5], [m - 0.6, 23.5], [m - 0.6, 22.6]], 0, 0.3)
  }
  { // the attic, back over the front range
    const x = 6.4, r: XY[] = [[AX - x + 0.7, -15], [AX + x - 0.7, -15], [AX + x, -14.3], [AX + x, -5.6], [AX - x, -5.6], [AX - x, -14.3]]
    walls(stone, r, 21.5, 26.05); walls(stone, r, 26.05, 26.4, inset(r, 0.35))
    const i = inset(r, 0.35); cap(roof, i, 26.4)
    const f = S(-15)
    for (const t of [-4, 0, 4]) {
      sash(f, t, 1.75, 22.75, 24.35)
      if (detail) { f.box(stone, t - 0.85, t + 0.85, 25.1, 25.5, 0, 0.1); if (t < 4) f.prism(stone, Array.from({ length: 8 }, (_, k) => [t + 2 + 0.3 * Math.cos(k * Math.PI / 4), 25.3 + 0.3 * Math.sin(k * Math.PI / 4)] as XY), 0, 0.1) }
    }
  }
  { // the loggia: floor, back wall, ceiling, piers and the carved panels over the openings
    const back = S(WY), x0 = AX - 6, x1 = AX + 6
    sheet(stone, [[x0, FY, LAND], [x1, FY, LAND], [x1, WY, LAND], [x0, WY, LAND]], UP)
    back.panel(stone, -6, 6, LAND, 19.4, 0)
    box(stone, x0, x1, PY + 0.35, WY - 0.6, 19.4, 22.2, true)
    sheet(stone, [[x0, WY - 0.6, 22.2], [x1, WY - 0.6, 22.2], [x1, WY - 0.6, 19.4], [x0, WY - 0.6, 19.4]], [0, 1, 0])
    sheet(stone, [[x0, WY - 0.6, 19.4], [x1, WY - 0.6, 19.4], [x1, WY, 19.4], [x0, WY, 19.4]], [0, 0, -1])
    for (const s of [-1, 1]) {
      const pier = (a: number, b: number, y: number, top: number) => {
        const [p, q] = [AX + s * a, AX + s * b].sort((u, v) => u - v)
        box(stone, p, q, y, WY, LAND, top - 0.3)
        const r: XY[] = [[p, y], [q, y], [q, -15], [p, -15]], i = inset(r, 0.25)
        walls(stone, r, top - 0.3, top, i); cap(stone, i, top)
      }
      pier(1.2, 2.8, PY, 22.9)
      pier(5.2, 6.02, PY, 22.9)
      if (detail) pier(5.6, 6.02, PY - 0.25, 23.2)
      if (detail) for (const t of [s * 2.0]) S(PY).box(stone, t - 0.12, t + 0.12, 21.0, 22.6, 0, 0.08)
    }
    for (const t of [-4, 0, 4]) {
      const f = S(PY + 0.35)
      f.box(trim, t - 1.15, t + 1.15, 19.75, 21.95, 0, detail ? 0.08 : 0.15)
      const ring = (r: number, n: number): XY[] => Array.from({ length: n }, (_, k) => [t + r * Math.cos((k / n) * 2 * Math.PI), 20.85 + r * Math.sin((k / n) * 2 * Math.PI)] as XY)
      if (t === 0) { // the seal
        f.prism(stone, ring(0.88, detail ? 20 : 10), 0.08, 0.24)
        if (detail) { f.prism(trim, ring(0.6, 16), 0.24, 0.32); f.prism(stone, [[-0.35, 20.6], [0, 20.4], [0.35, 20.6], [0.28, 21.1], [-0.28, 21.1]], 0.32, 0.4) }
      } else if (detail) { // a robed figure and what it stands before
        const k = Math.sign(t), P = (p: XY[]) => p.map(([a, z]) => [t + a, z] as XY)
        f.prism(stone, P(k > 0 ? [[-0.85, 19.9], [-0.3, 19.9], [-0.38, 21.1], [-0.75, 21.1]] : [[0.3, 19.9], [0.85, 19.9], [0.75, 21.1], [0.38, 21.1]]), 0.08, 0.24)
        f.box(stone, t - k * 0.72, t - k * 0.42, 21.2, 21.55, 0.08, 0.24)
        f.box(stone, t - 0.12, t + 0.06, 19.9, 21.75, 0.08, 0.18)
        for (let i = 0; i < 3; i++) f.prism(stone, P([[k > 0 ? 0.2 : -0.95, 20.0 + i * 0.55], [k > 0 ? 0.95 : -0.2, 20.15 + i * 0.55], [k > 0 ? 0.75 : -0.4, 20.45 + i * 0.55]]), 0.08, 0.2)
      } else f.box(stone, t - 0.7, t + 0.7, 20.1, 21.6, 0.15, 0.24)
      // the back wall: doors with their grille over, balcony, window
      if (detail) {
        back.box(roof, t - 1.02, t + 1.02, LAND, 13.75, 0, 0.12)
        for (const [a, b] of [[t - 0.88, t - 0.04], [t + 0.04, t + 0.88]]) { back.panel(win, a, b, LAND + 0.15, 11.6, 0.16); back.panel(win, a, b, 12.1, 13.6, 0.16) }
      } else back.panel(win, t - 1.0, t + 1.0, LAND, 13.7)
      back.box(stone, t - 1.2, t + 1.2, 14.15, 15.05, 0, 0.75, true)
      if (detail) for (let i = 0; i < 4; i++) back.box(trim, t - 0.95 + i * 0.5, t - 0.58 + i * 0.5, 14.4, 14.85, 0.75, 0.8)
      sash(back, t, 1.75, 15.15, 17.4)
    }
  }
  { // the steps, down to the sloping pavement, between their pedestals
    const n = detail ? 13 : 6, y0 = FY - 0.9, run = 4.6, low = 7.3
    box(stone, AX - 7.2, AX + 7.2, y0, FY, 0, LAND)
    for (let i = 0; i < n; i++) {
      const z = LAND - ((i + 1) * (LAND - low)) / (n + 1), y = y0 - (run * (i + 1)) / n, yp = y0 - (run * i) / n
      const r: XY[] = [[AX - 7.2, y], [AX + 7.2, y], [AX + 7.2, yp], [AX - 7.2, yp]]
      walls(stone, r, 0, z); cap(stone, r, z)
    }
    for (const s of [-1, 1]) {
      const [a, b] = [AX + s * 7.2, AX + s * 9.6].sort((u, v) => u - v)
      box(trim, a, b, FY - 4.2, FY + 0.2, 0, 9.55)
      // the bronze tripod lamp: base, three legs round a shaft, a bowl
      const c: XY = [(a + b) / 2, FY - 3], ring = (r: number, k = 8): XY[] => Array.from({ length: k }, (_, i) => [c[0] + r * Math.cos((i / k) * 2 * Math.PI), c[1] + r * Math.sin((i / k) * 2 * Math.PI)] as XY)
      walls(green, ring(0.8), 9.55, 9.8, ring(0.65)); cap(green, ring(0.65), 9.8)
      walls(green, ring(0.2, 6), 9.8, 11.4)
      walls(green, ring(0.3), 11.35, 11.75, ring(0.72)); walls(green, ring(0.72), 11.75, 12.05); cap(green, ring(0.72), 12.05); cap(green, ring(0.3), 11.35, false)
      for (let i = 0; i < 3; i++) {
        const an = (i / 3) * 2 * Math.PI - Math.PI / 2, u: XY = [Math.cos(an), Math.sin(an)], v: XY = [-u[1] * 0.09, u[0] * 0.09]
        const q = (r: number): XY[] => [[c[0] + u[0] * r + v[0], c[1] + u[1] * r + v[1]], [c[0] + u[0] * (r - 0.16) + v[0], c[1] + u[1] * (r - 0.16) + v[1]], [c[0] + u[0] * (r - 0.16) - v[0], c[1] + u[1] * (r - 0.16) - v[1]], [c[0] + u[0] * r - v[0], c[1] + u[1] * r - v[1]]]
        walls(green, q(0.55), 9.8, 11.8, q(0.68))
      }
      if (detail) { walls(green, ring(0.55), 10.35, 10.5); cap(green, ring(0.55), 10.5); cap(green, ring(0.55), 10.35, false) }
    }
    if (detail) for (const t of [-2.1, 2.1]) { // the two handrails
      const f = new Face([AX + t, 0], [1, 0]), A: XY = [y0 + 0.2, LAND + 0.95], Z: XY = [y0 - run, low + 1.1]
      f.prism(roof, [[Z[0], Z[1] - 0.08], [A[0], A[1] - 0.08], A, Z], -0.05, 0.05, true)
      for (let i = 0; i < 4; i++) { const y = A[0] + ((Z[0] - A[0]) * (i + 0.1)) / 3.3, z = A[1] + ((Z[1] - A[1]) * (i + 0.1)) / 3.3; f.box(roof, y - 0.05, y + 0.05, z - 1.15, z - 0.05, -0.05, 0.05, true) }
    }
  }

  return [
    { part: stone, material: finish('indiana-limestone', 0xdfd3c0) },
    { part: win, material: PALETTE.window },
    { part: green, material: finish('courthouse-green-metal', 0x98b9bb) },
    { part: brick, material: finish('buff-brick', 0xd0ab80) },
    { part: roof, material: finish('white-membrane-roof', 0xc8cdcf) },
    { part: trim, material: finish('pale-granite', 0xe9e4da) },
  ]
}

if (import.meta.main) for (const detail of [false, true]) {
  const parts = build(detail)
  settle(parts, SETTLE)
  await save('avl-us-courthouse', 'Federal Building and U.S. Courthouse', [35.59463, -82.55762], -122.4, parts, detail)
}
