/**
 * St. Michael's Cathedral Basilica, Toronto (1845-48, William Thomas;
 * tower and spire 1865-67, Henry Langley; clerestory dormers 1860s;
 * restored 2011-2016) — original procedural geometry, CC0-1.0.
 * bun generators/tor-st-michaels-cathedral.ts
 *
 * This file also exports the small church helpers (lancet, pinnacle,
 * rose, face) that tor-metropolitan-united.ts and tor-st-pauls-basilica.ts
 * import; merge it first.
 *
 * Frame: x east-north-east +, y north-north-west +, z up, metres; origin
 * at the anchor on the ground. Bearing 343.3 (the Toronto street grid; the
 * nave runs along x). Anchor = area centroid of OSM way/43808581:
 * -79.3770917, 43.6549918. The tower stands at the west end on Bond
 * Street (-x); Shuter Street is to the south (-y).
 *
 * Identity (from the photos):
 *  1. The tall west tower in buff brick: corner buttresses with pale
 *     pinnacles, a blind-arcade band, the belfry with three tall louvred
 *     lancets a face, a parapet with corner pinnacles and gabled lucarnes,
 *     and the tall dark slate octagonal spire with a band part way up.
 *  2. The row of pale gabled dormers along both sides of the steep dark
 *     slate roof (one per bay).
 *  3. The buff-brick side walls: tall lancets between buttresses with
 *     small pinnacles, and the mid-side gable with a rose and a door.
 *  4. The pointed west portal under a tall west window.
 *
 * Plan: OSM way/43808581 turned into this frame and simplified: body
 * x -28.3..28.6, y -13.2..13.2; side gables x -3.8..3.2 to y +-16.6;
 * east projection x 28.6..29.9. The OSM tower part way/289215698
 * (x -25.3..-15.1) sits about 5 m east of the real tower: the City of
 * Toronto 3D Massing tower tier is centred at x -25.8 (6.9 x 7.7 m), and
 * the photos show the tower on the west front, so the tower here is
 * x -30.0..-21.4, y -4.0..4.4 (the outline's west buttresses agree).
 * Heights (no lidar in Canada):
 *  - OSM: ridge 27.8 m, roof:height 16.38 (eaves 11.4); tower part 79.25 m
 *    with a 39.2 m pyramidal roof (tower 40 m, spire 40-79.25).
 *  - City of Toronto 3D Massing 2025 (https://open.toronto.ca/dataset/3d-massing/):
 *    tower tier 40.2 m; body average 19.0 m (the gable's mean of
 *    11.4 and 27.8 is 19.6); consistent.
 *  - measured in p1 against the 40 m tower: door 0.5-7 m, west window
 *    8.6-19.5, lancet 23-27, arcade band 27-29.5, belfry lancets
 *    31.4-37.6, spire band at 0.45 of the spire (57.5 m); the spire's foot
 *    about 0.55 of the tower's width (estimated, lucarnes hide it).
 *  - dormers: estimated from p1/p2 (about 3.4 m wide, apex about 21.5 m).
 *  - ground: Mapterhorn z15 0.9-1.7 m across the site; elevation 0.
 *
 * Colours: the cleaned buff-yellow brick from p2 (after the restoration),
 * pulled to the palette's lightness; the dormers, pinnacles and dressings
 * pale grey-white; the roof and spire dark slate, pulled lighter.
 * Night: the tower and spire floodlit; the lancets glow; doors `entrance`
 * (named so they glow, coloured the dark red-brown of the doors in p1).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  p1 "St Michael's Cathedral from Bond and Shuter.jpg", Ag25, CC BY-SA 3.0 —
 *     south-west, whole building (2011, before the restoration).
 *     https://commons.wikimedia.org/wiki/File:St_Michael%27s_Cathedral_from_Bond_and_Shuter.jpg
 *  p2 "St. Michael Cathedral - Toronto, ON 09-10-2017 11-05-49 AM.jpg", Jfvoll,
 *     CC BY-SA 4.0 — the south side in sun, after the restoration.
 *     https://commons.wikimedia.org/wiki/File:St._Michael_Cathedral_-_Toronto,_ON_09-10-2017_11-05-49_AM.jpg
 *  p3 "St. Michael's Cathedral during the winter.jpg", Ladybugs100, CC0 —
 *     the tower close up from the south.
 *     https://commons.wikimedia.org/wiki/File:St._Michael%27s_Cathedral_during_the_winter.jpg
 *  p4 "Picture emphasizing the tower and showing the facade.jpg", Mrdesouz,
 *     CC BY-SA 3.0 — south-west.
 *     https://commons.wikimedia.org/wiki/File:Picture_emphasizing_the_tower_and_showing_the_facade.jpg
 * Massing: City of Toronto, 3D Massing 2025 (Open Government Licence – Toronto).
 * No look-only sources. No commercial imagery.
 *
 * Doubts: the north side is drawn as the mirror of the south (no photo);
 * the east end is drawn from the plan and the far end of p2 only; the
 * spire's crockets and the tower's finer tracery are left out.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { gableRoof, onWall, pyramid } from './atl-tech-tower'
import { box, ccw, circle, cornice, prism, save, type XY } from './atl-flatiron-building'

/** A pointed (equilateral) lancet: width w centred at s, from z0, springing at zs. */
export function lancet(s: number, w: number, z0: number, zs: number, seg = 4): [number, number][] {
  const pts: [number, number][] = [[s - w / 2, z0], [s + w / 2, z0]]
  for (let i = 0; i <= seg; i++) { const a = (Math.PI / 3) * (i / seg); pts.push([s - w / 2 + w * Math.cos(a), zs + w * Math.sin(a)]) }
  for (let i = seg - 1; i >= 0; i--) { const a = (Math.PI / 3) * (i / seg); pts.push([s + w / 2 - w * Math.cos(a), zs + w * Math.sin(a)]) }
  return pts.filter((p, i, arr) => i === 0 || Math.hypot(p[0] - arr[i - 1][0], p[1] - arr[i - 1][1]) > 1e-6)
}
/** A round disc (rose or oculus) on a wall a→b at s, centre height z. */
export function rose(p: Part, a: XY, b: XY, s: number, z: number, r: number, out = 0.06, n = 12) {
  onWall(p, a, b, Array.from({ length: n }, (_, i) => [s + r * Math.cos((i / n) * Math.PI * 2), z + r * Math.sin((i / n) * Math.PI * 2)] as [number, number]), out)
}
/** A convex polygon, wound to face `out`. */
export function face(p: Part, pts: V3[], out: V3) {
  const a = pts[0], b = pts[1], c = pts[2]
  const n = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
  const q = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...pts].reverse() : pts
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** A square pinnacle: a shaft of half-size r from z0 to z1, then a spike to z2. */
export function pinnacle(p: Part, c: XY, r: number, z0: number, z1: number, z2: number) {
  box(p, c[0] - r, c[0] + r, c[1] - r, c[1] + r, z0, z1, p, Math.min(0.12, r / 3))
  pyramid(p, c, r * 1.05, z1, z2, 4)
}
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

if (import.meta.main) {
  const brick = new Part(), dress = new Part(), slate = new Part(), win = new Part(), door = new Part()

  // ── Body: aisle walls to the eaves, one steep slate roof over all ──
  const X0 = -28.3, X1 = 28.6, Y = 13.2, EAVE = 11.4, RIDGE = 27.8
  const roofZ = (y: number) => RIDGE - ((RIDGE - EAVE) * Math.abs(y)) / Y
  prism(brick, rect(X0, X1, -Y, Y), 0, EAVE, null, 0)
  cornice(brick, rect(X0, X1, -Y, Y), EAVE - 0.7, 0.7, 0.3, null)
  gableRoof(slate, brick, X0, X1, -Y, Y, EAVE, RIDGE, 'x', 0.45, 0.3)
  // the east projection (chancel end)
  prism(brick, rect(X1 - 0.3, 29.9, -6.8, 6.3), 0, 9, slate, 0.3)
  onWall(win, [X1, -Y], [X1, Y], lancet(Y, 4.0, 6, 13.8), 0.06)
  onWall(win, [X1, -Y], [X1, Y], lancet(Y - 8.5, 2.0, 3, 7.5), 0.06)
  onWall(win, [X1, -Y], [X1, Y], lancet(Y + 8.5, 2.0, 3, 7.5), 0.06)
  // east corner pinnacles
  for (const y of [-Y, Y]) { box(brick, X1 - 0.8, X1 + 0.6, y - 0.6, y + 0.6, 0, 13.5, dress, 0.2); pyramid(dress, [X1 - 0.1, y], 0.55, 13.5, 17.5, 4) }

  // ── Both long sides (mirrored) ──
  const bays: [number, number][] = [[X0, -22.2], [-22.2, -16.0], [-16.0, -9.8], [-9.8, -3.8], [3.2, 9.1], [9.1, 15.3], [15.3, 21.6], [21.6, X1]]
  for (const sgn of [-1, 1]) {
    const yw = sgn * Y
    const A: XY = sgn < 0 ? [X0, yw] : [X1, yw], B: XY = sgn < 0 ? [X1, yw] : [X0, yw]
    const sOf = (x: number) => (sgn < 0 ? x - X0 : X1 - x)
    // buttresses with small pinnacles at every bay line
    for (const x of [-22.2, -16.0, -9.8, 9.1, 15.3, 21.6, X0 + 0.35]) {
      const y0 = sgn < 0 ? -Y - 0.9 : Y - 0.2, y1 = sgn < 0 ? -Y + 0.2 : Y + 0.9
      box(brick, x - 0.35, x + 0.35, y0, y1, 0, 10.2, dress, 0.15)
      pinnacle(dress, [x, sgn * (Y + 0.35)], 0.33, 10.2, 12.6, 14.6)
    }
    bays.forEach(([xa, xb], k) => {
      const cx = (xa + xb) / 2
      // the bay's lancet (the first, by the tower, is a smaller high window)
      if (k === 0) onWall(win, A, B, lancet(sOf(cx), 1.6, 5.5, 9.0), 0.06)
      else onWall(win, A, B, lancet(sOf(cx), 2.7, 2.2, 8.0), 0.06)
      // the gabled dormer on the roof over the bay
      const w = 3.4, yf = sgn * 10.4, zb = roofZ(10.4), ze = 18.6, za = 21.6
      const yE = sgn * (Y - (ze - EAVE) / ((RIDGE - EAVE) / Y)), yB = sgn * (Y - (za - EAVE) / ((RIDGE - EAVE) / Y))
      const xl = cx - w / 2, xr = cx + w / 2, out: V3 = [0, sgn, 0]
      face(dress, [[xl, yf, zb], [xr, yf, zb], [xr, yf, ze], [cx, yf, za], [xl, yf, ze]], out)
      face(dress, [[xl, yf, zb], [xl, yf, ze], [xl, yE, ze]], [-1, 0, 0])
      face(dress, [[xr, yf, zb], [xr, yf, ze], [xr, yE, ze]], [1, 0, 0])
      const ov = sgn * 0.35
      face(slate, [[xl - 0.25, yf + ov, ze - 0.2], [cx, yf + ov, za], [cx, yB, za], [xl - 0.25, yE, ze - 0.2]], [-1, 0, 1.2])
      face(slate, [[xr + 0.25, yf + ov, ze - 0.2], [cx, yf + ov, za], [cx, yB, za], [xr + 0.25, yE, ze - 0.2]], [1, 0, 1.2])
      const dA: XY = sgn < 0 ? [xl, yf] : [xr, yf], dB: XY = sgn < 0 ? [xr, yf] : [xl, yf]
      onWall(win, dA, dB, lancet(w / 2, 1.9, zb + 0.6, ze - 0.6), 0.05)
      for (const x of [xl, xr]) pinnacle(dress, [x, yf + sgn * 0.15], 0.17, zb, ze, za + 0.6)
    })
    // the mid-side gable: rose over a pointed door, pinnacled buttresses
    const GX0 = -3.8, GX1 = 3.2, yo = sgn * 16.6
    prism(brick, rect(GX0, GX1, Math.min(yw, yo), Math.max(yw, yo)), 0, 13, null, 0)
    gableRoof(slate, null, GX0, GX1, sgn < 0 ? yo : 6.3, sgn < 0 ? -6.3 : yo, 13, 19.6, 'y', 0.3, 0.3)
    face(brick, [[GX0, yo, 13], [GX1, yo, 13], [(GX0 + GX1) / 2, yo, 19.55]], [0, sgn, 0])
    const gA: XY = sgn < 0 ? [GX0, yo] : [GX1, yo], gB: XY = sgn < 0 ? [GX1, yo] : [GX0, yo]
    rose(win, gA, gB, 3.5, 11.2, 1.7)
    onWall(door, gA, gB, lancet(3.5, 2.2, 0.6, 4.6), 0.06)
    for (const x of [GX0, GX1]) {
      box(brick, x - 0.5, x + 0.5, sgn < 0 ? yo - 1.2 : yo - 0.4, sgn < 0 ? yo + 0.4 : yo + 1.2, 0, 15.5, dress, 0.2)
      pinnacle(dress, [x, yo + sgn * 0.4], 0.45, 15.5, 17.5, 21.5)
    }
  }

  // ── West front: aisle ends either side of the tower ──
  const TX0 = -30.0, TX1 = -21.4, TY0 = -4.0, TY1 = 4.4, TOP = 40
  for (const [ya, yb] of [[-Y, TY0], [TY1, Y]] as [number, number][]) {
    const a: XY = [X0, yb], b: XY = [X0, ya], L = yb - ya
    onWall(door, a, b, lancet(L / 2, 1.8, 0.8, 4.0), 0.06)
    onWall(win, a, b, lancet(L / 2, 1.6, 6.0, 9.4), 0.06)
    const yc = ya < 0 ? -Y : Y
    box(brick, X0 - 1.0, X0 + 0.6, yc - 0.6, yc + 0.6, 0, 16, dress, 0.2)
    pyramid(dress, [X0 - 0.2, yc], 0.6, 16, 21, 4)
    box(brick, X0 - 2.6, X0, (ya + yb) / 2 - 0.4 + (ya < 0 ? -2.6 : 2.6), (ya + yb) / 2 + 0.4 + (ya < 0 ? -2.6 : 2.6), 0, 7.5, dress, 0.3)
  }

  // ── The tower ──
  const TC: XY = [(TX0 + TX1) / 2, (TY0 + TY1) / 2], TR = rect(TX0, TX1, TY0, TY1)
  prism(brick, TR, 0, TOP, null, 0)
  for (const z of [22.8, 26.7]) cornice(dress, TR, z, 0.45, 0.22, null)
  cornice(dress, TR, 29.6, 0.9, 0.45, dress) // the pale weathering under the belfry
  cornice(dress, TR, TOP - 1.0, 1.0, 0.45, dress)
  // corner buttresses stepping up to pale pinnacles beside the belfry
  for (const [cx, cy] of [[TX0, TY0], [TX1, TY0], [TX1, TY1], [TX0, TY1]] as XY[]) {
    const sx = cx < TC[0] ? -1 : 1, sy = cy < TC[1] ? -1 : 1
    box(brick, Math.min(cx, cx + sx * 1.0), Math.max(cx, cx + sx * 1.0), Math.min(cy, cy - sy * 1.4), Math.max(cy, cy - sy * 1.4), 0, 28.5, dress, 0.25)
    box(brick, Math.min(cx, cx - sx * 1.4), Math.max(cx, cx - sx * 1.4), Math.min(cy, cy + sy * 1.0), Math.max(cy, cy + sy * 1.0), 0, 28.5, dress, 0.25)
    pinnacle(dress, [cx + sx * 0.3, cy + sy * 0.3], 0.55, 28.5, 33.5, 36.5)
    pinnacle(dress, [cx - sx * 0.55, cy - sy * 0.55], 0.6, TOP - 0.5, 43.5, 48)
  }
  const faces: [XY, XY][] = [[[TX0, TY0], [TX1, TY0]], [[TX1, TY0], [TX1, TY1]], [[TX1, TY1], [TX0, TY1]], [[TX0, TY1], [TX0, TY0]]]
  faces.forEach(([a, b], i) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    for (const d of [-2.0, 0, 2.0]) onWall(win, a, b, lancet(L / 2 + d, 1.45, 31.4, 36.4), 0.06)
    for (let k = 0; k < 5; k++) onWall(dress, a, b, lancet(1.6 + k * ((L - 3.2) / 4), 0.8, 27.3, 28.6, 2), 0.05)
    onWall(win, a, b, lancet(L / 2, 1.3, 23.4, 25.6), 0.06)
    if (i === 3) {
      // west: the portal under the great west window
      onWall(door, a, b, lancet(L / 2, 3.0, 0.8, 5.0), 0.06)
      onWall(win, a, b, lancet(L / 2, 3.4, 8.6, 16.6), 0.06)
    } else if (i === 0 || i === 2) onWall(win, a, b, lancet(L / 2, 1.4, 14, 17.5), 0.06)
  })

  // ── Spire: octagonal dark slate, a band part way up, lucarnes at its foot ──
  {
    const R0 = 2.55 / Math.cos(Math.PI / 8), TIP = 78.2
    const oct = (r: number, z: number) => ccw(circle(TC, r, 8, Math.PI / 8)).map(([x, y]) => [x, y, z] as V3)
    const taper = (z: number) => R0 * (1 - (z - TOP) / (TIP - TOP))
    slate.loft([oct(R0, TOP), oct(taper(57.1), 57.1)])
    slate.loft([oct(taper(57.1) + 0.3, 57.1), oct(taper(58.1) + 0.3, 58.1)])
    slate.cap(oct(taper(57.1) + 0.3, 57.1), false)
    slate.loft([oct(taper(58.1), 58.1), oct(0.05, TIP)])
    box(dress, TC[0] - 0.1, TC[0] + 0.1, TC[1] - 0.1, TC[1] + 0.1, TIP - 0.4, 79.25, null, 0)
    box(dress, TC[0] - 0.1, TC[0] + 0.1, TC[1] - 0.6, TC[1] + 0.6, 78.4, 78.65, null, 0)
    for (let i = 0; i < 4; i++) {
      const q = (Math.PI / 2) * i, n: XY = [Math.cos(q), Math.sin(q)], t: XY = [-n[1], n[0]]
      const d0 = R0 * Math.cos(Math.PI / 8) + 0.5, back = d0 - 2.6, w = 1.1, z0 = TOP, ze = 43.2, zt = 46.4
      const P = (s: number, d: number, z: number): V3 => [TC[0] + n[0] * d + t[0] * s, TC[1] + n[1] * d + t[1] * s, z]
      const out: V3 = [n[0], n[1], 0]
      face(dress, [P(-w, d0, z0), P(w, d0, z0), P(w, d0, ze), P(0, d0, zt), P(-w, d0, ze)], out)
      face(slate, [P(w, d0, ze), P(w, back, ze), P(0, back, zt), P(0, d0, zt)], [t[0] + n[0] * 0, t[1], 1])
      face(slate, [P(-w, back, ze), P(-w, d0, ze), P(0, d0, zt), P(0, back, zt)], [-t[0], -t[1], 1])
      face(dress, [P(w, back, z0), P(w, back, ze), P(w, d0, ze), P(w, d0, z0)], [t[0], t[1], 0])
      face(dress, [P(-w, d0, z0), P(-w, d0, ze), P(-w, back, ze), P(-w, back, z0)], [-t[0], -t[1], 0])
      const a: XY = [TC[0] + n[0] * d0 + t[0] * -w, TC[1] + n[1] * d0 + t[1] * -w], b: XY = [TC[0] + n[0] * d0 + t[0] * w, TC[1] + n[1] * d0 + t[1] * w]
      onWall(win, a, b, lancet(w, 1.1, z0 + 0.5, ze - 0.5, 2), 0.04)
    }
  }

  const lit = (p: V3, n: V3) => (n[2] > 0.75 ? 0.05 : p[0] < -20 ? 0.8 : 0.3)
  await save('tor-st-michaels-cathedral', "St. Michael's Cathedral Basilica", [
    { part: brick, material: { ...finish('smc-brick', 0xd8c191), floodlight: lit } },
    { part: dress, material: { ...finish('smc-dressing', 0xe6e3da), floodlight: lit } },
    { part: slate, material: { ...finish('smc-slate', 0x6f7782), floodlight: (p: V3) => (p[2] > 40 ? 0.5 : 0) } },
    { part: win, material: PALETTE.window },
    { part: door, material: { ...PALETTE.entrance, color: 0x8a5e4c } },
  ], { anchor: [43.6549918, -79.3770917], bearing: 343.3 }, 6500)
}
