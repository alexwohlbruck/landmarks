/**
 * Basilica Shrine of St. Mary, Wilmington, NC (1908-1911; Rafael Guastavino,
 * father and son, with Joseph Taft consulting): low and detail models,
 * procedural, CC0-1.0.
 *   bun generators/ilm-basilica-st-mary.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -4.65 (355.35).
 * Origin -77.9434105, 34.2322154, on the church's long axis. y = 0 is the
 * lowest ground at the walls (18.5 m NAVD88, the west end); the ground rises
 * about 0.5 m to South Fifth Avenue. Elevation 0.
 *
 * IDENTITY. OSM way/974389511 "Saint Mary Catholic Church"; the plaque by the
 * door (p8) reads BASILICA SHRINE OF SAINT MARY, 1908-1911, "Spanish Baroque
 * style church built with R. Guastavino's patented brick and tile vaulting
 * system without the use of steel or wooden beams". The rectory and the
 * school beside it are separate buildings and are not modelled.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (2020), raw points cut into
 * sections in the model's frame: the plan of the Greek cross with its square
 * corner blocks, cut diagonally above the belt; the belt cornice at 9.45 m;
 * parapets 13.95 m; barrel roofs springing at 12.6 m and crowning at 15.6 m;
 * curved gables 16.1 m; the dome (radius 7.4 m where it leaves the roofs, top
 * 19.15 m); its lantern (cornice 23.4 m, cross 25.9 m); the towers (4.8 m
 * square, cornices at 15.0 and 21.5 m, parapet 22.65 m, dome 24.7-26.6 m,
 * cross 30.4 m); the facade's ledges at 9.45, 10.9, 14.9 and 17.95 m; both
 * chapels; the chimney (16.85 m); the west apse and sacristy (6.4 m); the terraces and steps.
 * The OSM outline is a plain cross without the towers, and lies 1.2 m east
 * and 0.6 m south of the lidar walls; the lidar is followed.
 * SCALED from p1-p7: openings, pilasters, the lunette, the shaped gable, the
 * flower window, belfry openings, balustrades.
 * ESTIMATED: the north side, which no photo shows. The lidar has the same
 * walls, chapel and canopy there, so it mirrors the south.
 * LEFT OUT: lettering, wreaths, downpipes, railings, street lamps, the ramp,
 * and the free-standing columbarium court south-west of the church.
 *
 * Photos (evidence): "Basilica Shrine of St. Mary - Wilmington, North Carolina
 * 01.jpg" to "10.jpg" (p1-p10), Farragutful, CC BY-SA 4.0, Wikimedia Commons,
 * 18 January 2020. Aerial: USGS NAIP (public domain): green-white copper roofs.
 * Night: the stained glass glows; no night photo was found, so nothing else
 * is lit. The relief over the door is a plain pale tile panel with its
 * figures as masses.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, prism, capRing, rect, arc, onFace, flatShape, extrudeShape, archShape, archBand, lathe, disc } from './sea-tacoma-union-station'
import { box, grow, slabRing, quadO } from './nash-tennessee-state-capitol'
import { writeLod, slab, parapet } from './ilm-federal-courthouse'

// ====================================== shared with ilm-first-presbyterian-church

/** A wall face whose s runs along +x (south), +y (east), -x (north), -y (west). */
export const south = (y: number): Face => ({ o: [0, y, 0], n: [0, -1] })
export const north = (y: number): Face => ({ o: [0, y, 0], n: [0, 1] })
export const east = (x: number): Face => ({ o: [x, 0, 0], n: [1, 0] })
export const west = (x: number): Face => ({ o: [x, 0, 0], n: [-1, 0] })
/** A plate on a face with its back closed. */
export function solid(p: Part, f: Face, poly: XY[], d0: number, d1: number) {
  extrudeShape(p, f, poly, d0, d1)
  flatShape(p, { o: f.o, n: [-f.n[0], -f.n[1]] }, poly.map(([s, z]) => [-s, z] as XY), -d0)
}
/** The band between a path and the same path moved `t` to its left. */
export function ribbon(path: XY[], t: number): XY[] {
  const off = path.map((p, i): XY => {
    const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)]
    const dir = (u: XY, v: XY): XY => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; return [(v[0] - u[0]) / l, (v[1] - u[1]) / l] }
    const d0 = i ? dir(a, p) : dir(p, b), d1 = i < path.length - 1 ? dir(p, b) : d0
    const k = 1 / Math.max(0.45, 1 + d0[0] * d1[0] + d0[1] * d1[1])
    return [p[0] - (d0[1] + d1[1]) * k * t, p[1] + (d0[0] + d1[0]) * k * t]
  })
  return [...path, ...off.reverse()]
}
/** An arched panel bent round a drum of radius r, centred on angle a (degrees). */
export function bentArch(p: Part, cx: number, cy: number, r: number, a: number, w: number, z0: number, zs: number, n = 4) {
  const at = (s: number, z: number): V3 => { const t = (a * Math.PI) / 180 + s / r; return [cx + r * Math.cos(t), cy + r * Math.sin(t), z] }
  const nm = (s: number): V3 => { const t = (a * Math.PI) / 180 + s / r; return [Math.cos(t), Math.sin(t), 0] }
  const h = w / 2, top = (s: number) => zs + Math.sqrt(Math.max(0, h * h - s * s))
  for (let i = 0; i < n; i++) {
    const s0 = -h * Math.cos((i / n) * Math.PI), s1 = -h * Math.cos(((i + 1) / n) * Math.PI)
    p.tri(at(s0, z0), at(s1, z0), at(s1, top(s1)), undefined, undefined, undefined, [nm(s0), nm(s1), nm(s1)])
    p.tri(at(s0, z0), at(s1, top(s1)), at(s0, top(s0)), undefined, undefined, undefined, [nm(s0), nm(s1), nm(s0)])
  }
}
/** A Latin cross standing on z0, its arms along y (or x). */
export function cross(p: Part, x: number, y: number, z0: number, h: number, t = 0.17, along: 'x' | 'y' = 'y') {
  const a = h * 0.3, b = t / 2, zc = z0 + h * 0.62
  box(p, x - b, y - b, x + b, y + b, z0, z0 + h)
  if (along === 'y') box(p, x - b * 0.96, y - a, x + b * 0.96, y + a, zc, zc + t)
  else box(p, x - a, y - b * 0.96, x + a, y + b * 0.96, zc, zc + t)
}

// ================================================================ the model

const C = -1.1 // the dome's centre, on the axis
const NW = 6.4, TW = 6.6, TL = 11.45, KX = 8.7, KY = 8.6 // half widths: arms, transept; its length; corner blocks
const XW = -15, XE = 17.95
const BASE = 1.65, FLARE = 2.7, BELT = 9.45, SPRING = 12.6, PAR = 13.95, CROWN = 15.6
const TX = 15.5, TY = 8.2, FLOOR = 1.65

/** Above the belt the corners are cut and the nave stops behind the facade's screen. */
const crossPlan = (diag: boolean): XY[] => {
  const xe = diag ? 17.15 : XE
  const k = (sx: number, sy: number): XY[] => {
    const a: XY = [C + sx * KX, sy * NW], b: XY = [C + sx * KX, sy * KY], c: XY = [C + sx * TW, sy * KY]
    return diag ? [a, c] : [a, b, c]
  }
  return [
    [XW, -NW], ...k(-1, -1), [C - TW, -TL], [C + TW, -TL], ...k(1, -1).reverse(), [xe, -NW],
    [xe, NW], ...k(1, 1), [C + TW, TL], [C - TW, TL], ...k(-1, 1).reverse(), [XW, NW],
  ]
}

function build(D: boolean) {
  const brick = new Part(), tile = new Part(), copper = new Part(), win = new Part(), stone = new Part(), lead = new Part()
  const seg = D ? 12 : 6
  /** Proud brickwork: a plate in the detail model, a flat band in the low one. */
  const proud = (p: Part, f: Face, poly: XY[], d0: number, d1: number) => (D ? extrudeShape(p, f, poly, d0, d1) : flatShape(p, f, poly, d0 + 0.03))

  const cornice = (ring: XY[], z1: number, out: number, h = 0.55) => {
    if (D) slabRing(brick, grow(ring, out * 0.35), z1 - h - 0.25, z1 - h + 0.01, null)
    if (D) slabRing(brick, grow(ring, out * 0.65), z1 - h, z1 - h * 0.4, null)
    else prism(brick, null, ring, z1 - h - 0.3, z1 - h * 0.4)
    slabRing(tile, grow(ring, out), z1 - h * 0.4, z1)
  }
  const foot = (ring: XY[]) => {
    prism(stone, stone, grow(ring, 0.22), 0, BASE)
    capRing(stone, grow(ring, 0.22), 0, false)
    prism(brick, D ? brick : null, D ? grow(ring, 0.12) : ring, BASE, FLARE)
  }
  /** A round-headed window with a proud brick arch and a stone sill. */
  const arched = (f: Face, s: number, w: number, z0: number, zs: number, m: Part = win, d = 0) => {
    proud(brick, f, archBand(s, zs, w / 2, w / 2 + 0.28, z0, seg), d, d + 0.12)
    flatShape(m, f, archShape(s, w, z0, zs, seg), d + 0.04)
    if (D && m === win) slab(stone, f, s - w / 2 - 0.2, s + w / 2 + 0.2, z0 - 0.22, z0, d, d + 0.2)
    if (D && m === win) slab(tile, f, s - w / 2, s + w / 2, (z0 + zs) / 2 - 0.05, (z0 + zs) / 2 + 0.05, d + 0.03, d + 0.08)
  }
  const square = (f: Face, s: number, w: number, z0: number, z1: number) => {
    flatShape(win, f, [[s - w / 2, z0], [s + w / 2, z0], [s + w / 2, z1], [s - w / 2, z1]], 0.04)
    if (D) slab(stone, f, s - w / 2 - 0.15, s + w / 2 + 0.15, z0 - 0.22, z0, 0, 0.16)
    if (D) slab(brick, f, s - w / 2 - 0.12, s + w / 2 + 0.12, z1, z1 + 0.28, 0, 0.09)
  }
  const oculus = (f: Face, s: number, z: number, r: number) => {
    const c = arc(s, z, r, 0, 360, seg * 2).slice(0, -1)
    flatShape(win, f, c, 0.04)
    const o = arc(s, z, r + 0.3, 0, 360, seg * 2), i = arc(s, z, r, 0, 360, seg * 2)
    if (D) for (let k = 0; k < seg * 2; k++) extrudeShape(brick, f, [i[k], o[k], o[k + 1], i[k + 1]], 0, 0.12)
  }

  // ------------------------------------------------------------- the cross
  const low = crossPlan(false), up = crossPlan(true)
  foot(low)
  prism(brick, null, low, FLARE, BELT - 0.5)
  cornice(low, BELT, 0.45)
  if (D) slabRing(brick, grow(low, 0.08), 7.95, 8.15, null)
  prism(brick, null, up, BELT, PAR - 0.25)
  slabRing(tile, grow(up, 0.16), PAR - 0.25, PAR, null)
  if (D) slabRing(brick, grow(up, 0.08), 13.25, 13.4, null)
  parapet(brick, grow(up, 0.16), SPRING, PAR, 0.65)
  capRing(copper, grow(up, -0.4), SPRING)

  // barrel roofs, from the lidar sections
  const RW = 5.75, R = (RW * RW + (CROWN - SPRING) ** 2) / (2 * (CROWN - SPRING)), zc = CROWN - R
  const half = (Math.asin(RW / R) * 180) / Math.PI
  const barrel = (alongX: boolean, a: number, b: number) => {
    const n = D ? 14 : 6
    for (let i = 0; i < n; i++) {
      const t = [i, i + 1].map((k) => ((-half + (2 * half * k) / n) * Math.PI) / 180)
      const P = (e: number, q: number): V3 => (alongX ? [e, R * Math.sin(q), zc + R * Math.cos(q)] : [C + R * Math.sin(q), e, zc + R * Math.cos(q)])
      const N = (q: number): V3 => (alongX ? [0, Math.sin(q), Math.cos(q)] : [Math.sin(q), 0, Math.cos(q)])
      const u = undefined
      copper.tri(P(a, t[0]), P(b, t[0]), P(b, t[1]), u, u, u, [N(t[0]), N(t[0]), N(t[1])])
      copper.tri(P(a, t[0]), P(b, t[1]), P(a, t[1]), u, u, u, [N(t[0]), N(t[1]), N(t[1])])
    }
  }
  barrel(true, XW + 0.3, 17.2)
  barrel(false, -TL + 0.3, TL - 0.3)

  // curved gables on the three plain ends
  const GR = 7.6, gz = 16.1 - GR, ga = (Math.acos((PAR - gz) / GR) * 180) / Math.PI
  const gable = (f: Face, s: number) => {
    const curve = arc(s, gz, GR - 0.2, 90 - ga, 90 + ga, D ? 16 : 8)
    solid(brick, f, [[s - 6.3, PAR - 1.4], [s + 6.3, PAR - 1.4], [s + 6.3, PAR - 0.1], ...curve, [s - 6.3, PAR - 0.1]], -0.6, 0)
    solid(tile, f, ribbon(curve.slice().reverse(), 0.18), -0.66, 0.16)
    if (D) extrudeShape(brick, f, ribbon(arc(s, gz, GR - 0.6, 90 - ga, 90 + ga, 16).reverse(), 0.2), 0, 0.08)
  }
  gable(south(-TL), C); gable(north(TL), -C); gable(west(XW), 0)

  // the dome and its lantern
  const DR = 9.4, dz = 19.15 - DR, domeR = (z: number) => Math.sqrt(DR * DR - (z - dz) ** 2)
  const a0 = Math.acos((SPRING - dz) / DR), nd = D ? 8 : 4
  const prof = Array.from({ length: nd + 1 }, (_, k): XY => { const a = a0 + ((0.09 - a0) * k) / nd; return [DR * Math.sin(a), dz + DR * Math.cos(a)] })
  lathe(copper, C, 0, prof, D ? 36 : 24)
  if (D) for (let i = 0; i < 36; i++) { // standing seams
    const t = (i * Math.PI) / 18, w = 0.05
    const pt = (r: number, z: number, s: number): V3 => [C + r * Math.cos(t) - s * Math.sin(t), r * Math.sin(t) + s * Math.cos(t), z]
    for (let k = 2; k < nd; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
      quadO(copper, pt(r0, z0, -w), pt(r1, z1, -w), pt(r1, z1 + 0.09, 0), pt(r0, z0 + 0.09, 0), [Math.sin(t), -Math.cos(t), 0.5])
      quadO(copper, pt(r0, z0, w), pt(r1, z1, w), pt(r1, z1 + 0.09, 0), pt(r0, z0 + 0.09, 0), [-Math.sin(t), Math.cos(t), 0.5])
    }
  }
  const L = D ? 16 : 8
  lathe(brick, C, 0, [[1.0, domeR(18.9) > 0 ? 18.8 : 18.8], [1.0, 20.55], [1.22, 20.6], [1.22, 20.8], [0.8, 20.82]], L)
  lathe(lead, C, 0, [[0.8, 20.8], [0.8, 22.7]], L)
  if (D) for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + 0.39; box(brick, C + 0.88 * Math.cos(a) - 0.16, 0.88 * Math.sin(a) - 0.16, C + 0.88 * Math.cos(a) + 0.16, 0.88 * Math.sin(a) + 0.16, 20.8, 22.7) }
  lathe(brick, C, 0, [[0.8, 22.65], [1.1, 22.7], [1.1, 23.2]], L)
  lathe(tile, C, 0, [[1.1, 23.2], [1.32, 23.25], [1.32, 23.45], [1.05, 23.47]], L)
  lathe(stone, C, 0, [[1.05, 23.45], [0.98, 23.85], [0.72, 24.25], [0.3, 24.5], [0, 24.55]], L)
  if (D) for (let i = 0; i < 8; i++) { // the red ribs between the white tiles
    const a = (i * Math.PI) / 4, q = (r: number, z: number, s: number): V3 => [C + r * Math.cos(a) - s * Math.sin(a), r * Math.sin(a) + s * Math.cos(a), z]
    const pr: XY[] = [[1.08, 23.47], [1.01, 23.87], [0.74, 24.28], [0.3, 24.53]]
    for (let k = 0; k < 3; k++) quadO(tile, q(pr[k][0], pr[k][1], -0.12), q(pr[k][0], pr[k][1], 0.12), q(pr[k + 1][0], pr[k + 1][1], 0.1), q(pr[k + 1][0], pr[k + 1][1], -0.1), [Math.cos(a), Math.sin(a), 0.6])
  }
  lathe(tile, C, 0, [[0.3, 24.45], [0.14, 24.8], [0.24, 24.95], [0, 25.1]], 8)
  cross(tile, C, 0, 25.0, 0.9, 0.16)

  // ------------------------------------------------- windows of the four arms
  for (const sy of [-1, 1]) {
    const f = sy < 0 ? south(-NW) : north(NW), g = (x: number) => -sy * x
    arched(f, g(-12.4), 1.3, 3.8, 7.0)
    oculus(f, g(-12.4), 11.7, 0.78)
    arched(f, g(10.3), 1.3, 3.8, 7.0)
    proud(brick, f, archBand(g(10.3), 9.95, 1.55, 1.9, 9.5, seg), 0, 0.12)
    flatShape(win, f, archShape(g(10.3), 3.1, 9.85, 9.95, seg), 0.04)
    // the great lunette of the transept
    const e = sy < 0 ? south(-TL) : north(TL), m = g(C)
    proud(brick, e, archBand(m, 9.75, 2.75, 3.3, 9.46, seg + 4), 0, 0.16)
    flatShape(win, e, archShape(m, 5.5, 9.6, 9.75, seg + 4), 0.04)
    if (D) {
      for (const s of [-1.8, -0.9, 0, 0.9, 1.8]) slab(tile, e, m + s - 0.04, m + s + 0.04, 9.6, 9.75 + Math.sqrt(2.72 ** 2 - s * s), 0.03, 0.09)
      for (const z of [10.6, 11.5]) { const h = Math.sqrt(2.72 ** 2 - (z - 9.75) ** 2); slab(tile, e, m - h, m + h, z - 0.04, z + 0.04, 0.03, 0.09) }
      slab(brick, e, m - 0.08, m + 0.08, 13.7, 14.9, 0, 0.1); slab(brick, e, m - 0.35, m + 0.35, 14.4, 14.56, 0, 0.09)
    }
    // the chapel: a round bay with three windows
    const [b0, b1] = sy < 0 ? [180, 360] : [0, 180], yc = sy * TL, r = 2.55
    lathe(stone, C, yc, [[r + 0.22, 0], [r + 0.22, BASE], [r, BASE + 0.01]], seg, b0, b1)
    lathe(brick, C, yc, [[r + 0.12, BASE], [r + 0.12, FLARE], [r, FLARE + 0.02], [r, 7.75], [r + 0.15, 7.8], [r + 0.15, 8.0]], seg, b0, b1)
    lathe(tile, C, yc, [[r + 0.15, 8.0], [r + 0.4, 8.05], [r + 0.4, 8.25], [r + 0.05, 8.27]], seg, b0, b1)
    lathe(brick, C, yc, [[r + 0.05, 8.25], [r + 0.05, 8.75], [r - 0.3, 8.76], [r - 0.3, 8.1]], seg, b0, b1)
    lathe(lead, C, yc, [[r - 0.25, 8.15], [0, 9.0]], seg, b0, b1)
    for (const a of [-52, 0, 52]) {
      const A = sy * 90 + a
      if (D) bentArch(brick, C, yc, r + 0.05, A, 1.45, 3.9, 6.45, seg / 2)
      bentArch(win, C, yc, r + 0.09, A, 1.0, 4.1, 6.4, seg / 2)
    }
    if (D) for (const a of [-78, -26, 26, 78]) { const A = ((sy * 90 + a) * Math.PI) / 180, x = C + r * Math.cos(A), y = yc + r * Math.sin(A); box(brick, x - 0.2, y - 0.2, x + 0.2, y + 0.2, FLARE, 7.8, null) }

    // the diagonal corners' louvred arches
    for (const sx of [-1, 1]) {
      const n: XY = [(sx * (KY - NW)) / Math.hypot(KY - NW, KX - TW), (sy * (KX - TW)) / Math.hypot(KY - NW, KX - TW)]
      const d: Face = { o: [C + (sx * (KX + TW)) / 2, (sy * (KY + NW)) / 2, 0], n }
      arched(d, 0, 0.75, 10.6, 11.85, lead)
      if (D) for (const s of [-1.05, 1.05]) slab(brick, d, s - 0.25, s + 0.25, BELT, PAR - 0.3, 0, 0.14)
    }
    // the side door under its canopy, on the transept's west wall
    const w = west(C - TW), dy = -sy * 10.05
    flatShape(tile, w, [[dy - 0.55, BASE], [dy + 0.55, BASE], [dy + 0.55, 4.1], [dy - 0.55, 4.1]], 0.14)
    const y0 = Math.min(sy * 8.72, sy * 11.3), y1 = Math.max(sy * 8.72, sy * 11.3)
    box(stone, C - KX - 0.2, y0, C - TW, y1, 0, BASE - 0.05)
    box(lead, C - KX - 0.2, y0, C - TW, y1, 4.6, 4.82)
    box(lead, C - KX - 0.1, sy * 11.15 - 0.06, C - KX + 0.02, sy * 11.15 + 0.06, BASE - 0.05, 4.6, null)
  }

  // ------------------------------------------------------- the west end
  const SX = -20.5, SY = 6.2, sac = rect(SX, -SY, XW + 0.1, SY)
  foot(sac)
  prism(brick, null, sac, FLARE, 6.0)
  slabRing(brick, grow(sac, 0.14), 5.8, 6.15, null)
  slabRing(stone, grow(sac, 0.2), 6.15, 6.4, null)
  parapet(stone, grow(sac, 0.2), 6.1, 6.4, 0.55)
  capRing(lead, grow(sac, -0.3), 6.1)
  for (const s of [-4.6, -2.7, 2.7, 4.6]) square(west(SX), s, 0.85, 3.6, 5.1)
  for (const x of [-18.9, -16.8]) { square(south(-SY), x, 0.9, 3.6, 5.1); square(north(SY), -x, 0.9, 3.6, 5.1) }
  const wf = west(SX)
  flatShape(tile, wf, archShape(0, 1.1, BASE + 0.05, 4.2, seg), 0.14)
  flatShape(win, wf, archShape(0, 0.9, 4.2, 4.25, seg), 0.18)
  extrudeShape(brick, wf, archBand(0, 4.2, 0.55, 0.8, BASE + 0.05, seg), 0.1, 0.22)
  solid(brick, wf, [[-1.1, 5.2], [1.1, 5.2], [1.1, 5.4], [0, 6.05], [-1.1, 5.4]], 0, 0.45)
  if (D) for (const s of [-0.9, 0.9]) slab(brick, wf, s - 0.12, s + 0.12, 4.6, 5.2, 0, 0.35)
  for (let i = 0; i < (D ? 6 : 3); i++) { const n = D ? 6 : 3; box(stone, SX - 0.9 - (2.9 * (i + 1)) / n, -0.95, i ? SX - 0.9 - (2.9 * i) / n : SX, 0.95, 0, (BASE + 0.05) * (1 - i / n)) }

  const AS = D ? 16 : 8
  lathe(brick, XW, 0, [[3.9, 6.0], [3.9, 8.6], [4.1, 8.65], [4.1, 9.0]], AS, 90, 270)
  lathe(tile, XW, 0, [[4.1, 9.0], [4.4, 9.05], [4.4, BELT], [3.55, BELT + 0.01]], AS, 90, 270)
  lathe(brick, XW, 0, [[3.6, BELT], [3.6, 11.1], [3.72, 11.12], [3.72, 11.4], [3.3, 11.42], [3.3, 11.1]], AS, 90, 270)
  lathe(lead, XW, 0, [[3.35, 11.2], [3.0, 11.85], [2.1, 12.5], [1.0, 12.9], [0, 13.0]], AS, 90, 270)
  for (const a of [112, 146, 180, 214, 248]) {
    if (D) bentArch(brick, XW, 0, 3.76, a, 1.35, 9.9, 10.95, seg / 2)
    bentArch(win, XW, 0, 3.8, a, 0.75, 10.0, 10.8, seg / 2)
  }
  // the chimney at the north-west corner, with its gabled hood
  box(brick, -14.8, 4.75, -14.0, 5.85, 12.6, 15.9)
  box(lead, -14.6, 4.85, -14.2, 5.75, 15.9, 16.3, null)
  for (const y of [4.75, 5.67]) box(brick, -14.8, y, -14.0, y + 0.18, 15.9, 16.3, null)
  solid(tile, west(-14.8), [[-6.0, 16.25], [-4.6, 16.25], [-5.3, 16.85]], -0.85, 0.05)

  // ------------------------------------------------------------ the towers
  for (const sy of [-1, 1]) {
    const y = sy * TY, sq = (h: number) => rect(TX - h, y - h, TX + h, y + h)
    foot(sq(2.48))
    prism(brick, null, sq(2.48), FLARE, 14.4)
    cornice(sq(2.48), 15.0, 0.62, 0.65)
    prism(brick, null, sq(2.42), 15.0, 16.2)
    slabRing(brick, sq(2.55), 16.2, 16.5)
    prism(brick, null, sq(2.25), 16.5, 20.8)
    cornice(sq(2.35), 21.5, 0.55, 0.7)
    const faces: [Face, number, boolean][] = [[east(TX), y, true], [west(TX), -y, true], [sy < 0 ? south(y) : north(y), -sy * TX, true], [sy < 0 ? north(y) : south(y), sy * TX, false]]
    for (const [f0, s, outer] of faces) {
      const f = (h: number): Face => ({ o: [f0.o[0] + f0.n[0] * h, f0.o[1] + f0.n[1] * h, 0], n: f0.n })
      const b = f(2.25)
      arched(b, s, 1.0, 16.95, 19.1, lead)
      if (D) slab(stone, b, s - 0.7, s + 0.7, 16.7, 16.95, 0, 0.2)
      // two pilasters each side, the outer ones at the corners
      for (const q of [-1, 1]) for (const [c, w] of [[1.95, 0.6], [1.15, 0.45]]) {
        if (!D && c < 1.5) continue
        slab(brick, b, s + q * c - w / 2, s + q * c + w / 2, 16.5, 20.3, 0, 0.16)
      }
      if (D) slab(brick, b, s - 2.25, s + 2.25, 20.3, 20.5, 0, 0.2)
      if (!outer) continue
      const l = f(2.48)
      if (f0.n[0] >= 0) square(l, s, 0.62, 3.75, 5.2)
      square(l, s, 0.66, 11.2, 12.55)
      // the sunk panel: corner strips and a corbelled head
      if (D) for (const q of [-1, 1]) slab(brick, l, s + q * 2.1 - 0.38, s + q * 2.1 + 0.38, FLARE, 14.2, 0, 0.1)
      if (D) slab(brick, l, s - 1.72, s + 1.72, 13.7, 14.2, 0, 0.1)
      if (D) for (let i = 0; i < 8; i++) slab(brick, l, s - 1.6 + i * 0.44, s - 1.45 + i * 0.44, 13.5, 13.7, 0, 0.1)
    }
    // the parapet: piers with stone balls, a pierced balustrade between
    prism(brick, lead, sq(2.2), 21.45, 21.55)
    const pr = 2.27, ps = D ? [-pr, -0.78, 0.78, pr] : [-pr, pr]
    for (const [a, bb] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const rail = (z0: number, z1: number, t: number) => (a ? box(brick, TX + a * pr - t, y - pr, TX + a * pr + t, y + pr, z0, z1) : box(brick, TX - pr, y + bb * pr - t, TX + pr, y + bb * pr + t, z0, z1))
      if (D) {
        rail(21.5, 21.85, 0.14); rail(22.3, 22.62, 0.16)
        for (const q of [-1.7, -1.25, -0.27, 0.27, 1.25, 1.7]) { const x = a ? TX + a * pr : TX + q, yy = a ? y + q : y + bb * pr; box(brick, x - 0.11, yy - 0.11, x + 0.11, yy + 0.11, 21.85, 22.3, null) }
      } else rail(21.5, 22.6, 0.14)
      for (const q of ps) {
        if (Math.abs(q) === pr && bb) continue // the corners belong to one pair of sides
        const x = a ? TX + a * pr : TX + q, yy = a ? y + q : y + bb * pr
        box(brick, x - 0.24, yy - 0.24, x + 0.24, yy + 0.24, 21.5, 22.75)
        lathe(tile, x, yy, D ? [[0.12, 22.74], [0.12, 22.84], [0.24, 23.0], [0.2, 23.22], [0, 23.32]] : [[0.12, 22.74], [0.26, 23.0], [0, 23.32]], D ? 8 : 6)
      }
    }
    // drum, tiled dome, turret and cross
    const T = D ? 16 : 10
    lathe(brick, TX, y, [[1.6, 21.5], [1.6, 24.2]], T)
    for (let i = 0; i < 4; i++) { if (D) bentArch(brick, TX, y, 1.64, i * 90, 0.95, 22.4, 23.35, seg / 2); bentArch(lead, TX, y, 1.68, i * 90, 0.55, 22.4, 23.35, seg / 2) }
    lathe(tile, TX, y, [[1.6, 24.2], [1.88, 24.35], [1.88, 24.65], [1.62, 24.7], [1.52, 25.35], [1.22, 25.95], [0.8, 26.35], [0.42, 26.5]], T)
    if (D) for (let i = 0; i < 8; i++) { // white tile chevrons round the dome
      const at = (a: number, t: number): V3 => { const r = 1.66 - 0.36 * t, z = 24.95 + 0.95 * t; return [TX + r * Math.cos(a), y + r * Math.sin(a), z] }
      const m = ((i + 0.5) * Math.PI) / 4, h = 0.3, w = 0.12
      for (const q of [-1, 1]) quadO(stone, at(m + q * 0.02, 0), at(m + q * (0.02 + w), 0), at(m + q * (h + w * 0.6), 1), at(m + q * (h - w * 0.6), 1), [Math.cos(m), Math.sin(m), 0.5])
    }
    lathe(stone, TX, y, [[0.4, 26.4], [0.36, 27.85]], 8)
    lathe(tile, TX, y, [[0.36, 27.8], [0.56, 27.95], [0.56, 28.15], [0.3, 28.3], [0.34, 28.6], [0.14, 28.85], [0, 29.1]], 8)
    cross(tile, TX, y, 29.0, 1.4, 0.2)
  }

  // ------------------------------------------------------------- the facade
  const F = east(18.0)
  // the screen between the towers: shoulders, cornice and shaped gable
  const mirror = (h: XY[]): XY[] => [...h, ...h.slice().reverse().filter(([s]) => s > 1e-6).map(([s, z]) => [-s, z] as XY)]
  const sh: XY[] = [[5.75, 12.35], [5.2, 12.5], ...arc(3.75, 12.55, 1.42, 20, 90, D ? 6 : 4)]
  solid(brick, F, mirror([[5.75, 9.0], ...sh, [3.75, 14.35]]), -0.9, 0)
  for (const q of [-1, 1]) {
    const path = sh.map(([s, z]) => [q * s, z] as XY)
    solid(tile, F, q > 0 ? ribbon(path.slice().reverse(), 0.22) : ribbon(path, 0.22), -0.95, 0.14)
    for (const c of [2.5, 3.45]) if (D || c < 3) slab(brick, F, q * c - 0.3, q * c + 0.3, 10.9, 14.35, 0, 0.13)
  }
  box(tile, 17.0, -3.85, 18.25, 3.85, 14.35, 14.55); box(tile, 16.9, -4.0, 18.4, 4.0, 14.55, 14.92)
  const g1: XY[] = [[1.95, 15.4], ...arc(1.95, 16.75, 1.35, 270, 205, D ? 6 : 3), [0.72, 16.85]]
  solid(brick, F, mirror([[3.05, 14.9], [3.05, 15.4], ...g1, [0.62, 17.6]]), -0.8, 0)
  for (const q of [-1, 1]) {
    const path = g1.map(([s, z]) => [q * s, z] as XY)
    solid(tile, F, q > 0 ? ribbon(path.slice().reverse(), 0.2) : ribbon(path, 0.2), -0.86, 0.14)
    const v = arc(q * 0.62, 16.85, 0.3, 0, 360, D ? 12 : 8).slice(0, -1)
    solid(tile, F, v, -0.86, 0.2) // the volutes
    // the obelisk piers with balls and crosses
    box(brick, 17.35, q * 2.5 - 0.42, 18.12, q * 2.5 + 0.42, 14.9, 15.75)
    box(tile, 17.25, q * 2.5 - 0.52, 18.22, q * 2.5 + 0.52, 15.75, 15.95)
    lathe(tile, 17.73, q * 2.5, [[0.28, 15.95], [0.14, 16.15], [0.3, 16.4], [0.24, 16.62], [0, 16.8]], D ? 10 : 6)
    cross(tile, 17.73, q * 2.5, 16.7, 0.85, 0.13)
  }
  box(tile, 17.1, -0.85, 18.18, 0.85, 17.55, 17.75); box(tile, 17.2, -0.6, 18.08, 0.6, 17.75, 17.98)

  // the flower window
  const flower = (k: number): XY[] => [0, 1, 2, 3].flatMap((i) => {
    const t = (i * Math.PI) / 2, rot = ([x, y]: XY): XY => [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]
    return [[0.8, -0.8], [0.8, -0.5], ...arc(0.62, 0, 0.5, -62, 62, D ? 6 : 4), [0.8, 0.5]].map((p) => rot(p as XY)).map(([x, y]) => [x * k, 12.45 + y * k] as XY)
  })
  extrudeShape(brick, F, flower(1.32), 0, 0.12)
  flatShape(win, F, flower(1), 0.17)
  if (D) { for (const s of [-0.42, 0.42]) slab(tile, F, s - 0.04, s + 0.04, 11.6, 13.3, 0.16, 0.21); slab(tile, F, -1.05, 1.05, 12.41, 12.49, 0.16, 0.21) }

  // the lower order: a projecting screen with four pilasters
  const P = east(18.35), PX = [-5.35, -2.65, 2.65, 5.35]
  box(stone, 17.9, -6.0, 18.75, 6.0, 0, 1.75)
  // wall with the doorway's arch cut out of it
  solid(brick, P, [[-6.0, 1.7], [-1.5, 1.7], [-1.5, 5.85], ...arc(0, 5.85, 1.5, 180, 0, seg + 2), [1.5, 1.7], [6.0, 1.7], [6.0, 9.0], [-6.0, 9.0]], -0.4, 0)
  const order = (part: Part, z0: number, z1: number, d: number, e: number) => {
    slab(part, P, -6.0 - e, 6.0 + e, z0, z1, 0, d)
    for (const s of PX) slab(part, P, s - 0.45 - e, s + 0.45 + e, z0, z1, 0, d + 0.34)
  }
  for (const s of PX) { slab(brick, P, s - 0.45, s + 0.45, 2.7, 8.1, 0, 0.32); slab(brick, P, s - 0.55, s + 0.55, 1.75, 2.7, 0, 0.42) }
  order(tile, 8.05, 8.3, 0.1, 0.06)
  order(brick, 8.3, 8.95, 0.02, 0)
  if (D) order(tile, 8.95, 9.15, 0.2, 0.12)
  order(tile, 9.12, BELT, 0.36, 0.22)
  box(brick, 17.9, -5.97, 18.35, 5.97, 9.0, 10.72, null)
  for (const s of PX) slab(brick, P, s - 0.42, s + 0.42, BELT, 10.72, 0, 0.34)
  order(tile, 10.72, 10.92, 0.1, 0.06)
  box(tile, 17.95, -6, 18.36, 6, 10.7, 10.92)
  for (const q of [-1, 1]) {
    arched(P, q * 4.0, 0.95, 2.95, 4.7)
    slab(tile, P, q * 4.0 - 0.88, q * 4.0 + 0.88, 5.5, 5.72, 0, 0.12)
    // the blind quatrefoil medallion
    const md = D ? Array.from({ length: 8 }, (_, i): XY => { const a = (i * Math.PI) / 4, r = i % 2 ? 0.62 : 0.74; return [q * 4.0 + r * Math.cos(a), 6.9 + r * Math.sin(a)] }) : arc(q * 4.0, 6.9, 0.62, 0, 360, 8).slice(0, -1)
    extrudeShape(stone, P, md, 0, 0.08)
    extrudeShape(brick, P, arc(q * 4.0, 6.9, 0.4, 0, 360, 8).slice(0, -1), 0.08, 0.12)
  }
  // door, transom, lintel and the tiled lunette under its archivolt
  flatShape(tile, P, [[-1.5, 1.7], [1.5, 1.7], [1.5, 5.4], [-1.5, 5.4]], -0.3)
  flatShape(win, P, [[-1.15, 4.35], [1.15, 4.35], [1.15, 5.05], [-1.15, 5.05]], -0.25)
  if (D) { slab(brick, P, -0.04, 0.04, 1.7, 4.2, -0.3, -0.22); for (const z of [1.7, 4.1, 5.2]) slab(brick, P, -1.4, 1.4, z, z + 0.08, -0.3, -0.24) }
  slab(tile, P, -2.1, 2.1, 5.45, 5.85, -0.3, 0.14)
  flatShape(stone, P, archShape(0, 3.0, 5.85, 5.86, seg + 2), -0.2)
  if (D) for (const [s, h, w] of [[-1.0, 0.75, 0.3], [-0.55, 0.95, 0.32], [0, 1.2, 0.4], [0.5, 1.0, 0.32], [0.95, 0.8, 0.3]]) solid(stone, P, arc(s, 5.85, 1, 0, 180, 6).map(([x, z]) => [s + (x - s) * w * 0.62, 5.85 + (z - 5.85) * h] as XY), -0.2, -0.13)
  extrudeShape(tile, P, archBand(0, 5.85, 1.4, 1.85, 5.84, seg + 2), -0.05, 0.16)
  slab(tile, P, -0.2, 0.2, 7.15, 7.9, 0, 0.3)

  // steps and terraces
  box(brick, 18.3, -2.9, 20.9, 2.9, 0, FLOOR, stone)
  box(brick, 18.3, -6.1, 24.8, 6.1, 0, 1.32, stone)
  for (let i = 0; i < 3; i++) box(brick, 24.7, -6.1, 25.2 + i * 0.42, 6.1, 0, 1.08 - i * 0.24, stone)

  return [
    { part: brick, material: finish('guastavino-brick', 0xc18466) },
    { part: tile, material: finish('oxblood-terracotta', 0x8f5248) },
    { part: copper, material: finish('green-copper', 0x8fc3b4) },
    { part: win, material: PALETTE.window },
    { part: stone, material: PALETTE.stone },
    { part: lead, material: finish('lead-roof', 0x6a727a) },
  ]
}

if (import.meta.main) for (const detail of [false, true]) await writeLod('ilm-basilica-st-mary', 'Basilica Shrine of St. Mary', build(detail), {}, detail)
