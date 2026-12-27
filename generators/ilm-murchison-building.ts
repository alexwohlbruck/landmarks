/**
 * Murchison Building, Wilmington, NC (1913-14, Kenneth M. Murchison), an
 * eleven-storey bank and office tower at Front and Chestnut Streets: low and
 * detail models, procedural, CC0-1.0.
 *   bun generators/ilm-murchison-building.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -5.6 (354.4).
 * Origin -77.94941, 34.23779, just north of the tower's middle. y = 0 is
 * the lowest ground under the footprint, at the annex's north-west corner; the
 * Chestnut Street pavement at the south-west corner is 0.3 m higher and Front
 * Street 4.3 to 4.9 m. Elevation 0. Heights quoted below, and the constants,
 * are from the south-west pavement; LIFT adds the 0.3 m.
 *
 * IDENTITY. OSM way/683966744 ("The Murchison Building", 11 levels, wikidata
 * Q6937544). The name is on the frieze over both streets (m1, m2). It is the
 * second building of the Murchison National Bank: the first, a four-storey
 * building of 1902, stands across the street and is not this one
 * (https://en.wikipedia.org/wiki/Murchison_Building).
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (flown 2020), 0.5 m grid: the
 * tower's walls, its roof at 46.2 m and edge at 46.8 m, the light court in
 * the north side (4.1 x 6.3 m), the roof houses, the low west annex (roof
 * 13.6 m, parapet 14.9 m) and its link. The OSM outline agrees within half a
 * metre, except the Chestnut Street wall: the lidar puts it 1.3 m further
 * south, for the tower and the annex alike, and is followed.
 * way/683966746 (Pender's Cafe) shares the party wall behind the east block
 * and is a separate building, left to the map.
 * SCALED from m1 (Chestnut Street, corrected for its angle), m2 and m3 against
 * those heights: 3.27 m storeys, bay spacing, window groups 5 x 3 on Chestnut
 * Street and 2-3-2 on Front Street and at the back, the base with its
 * arches and Doric columns, the terracotta storeys, cornice and cresting.
 * ESTIMATED: the depth of the entrance recess, the annex's west and north
 * windows (m5 shows only its top storey), the court's floor.
 * LEFT OUT: antennas and the netting round the cornice (temporary), the
 * lettering, the blue terracotta lines, lintel and brick patterns.
 *
 * Photos (evidence):
 *  m1 "Murchison Building.JPG", Mbmariogc3s, CC BY-SA 3.0, Commons: south, high
 *  m2 "Murchison Building Front Left.jpg", EoRdE6, CC BY-SA 4.0, Commons: south-east
 *  m3 "MurchisonBuilding2.jpg", Sethwan, GFDL on Commons (look-only: seen, and
 *     only confirms m2)
 *  m4 "MurchisonBuilding.jpg", Sethwan, public domain, Commons: north-east, the court
 *  m5 "Hotel by the River - panoramio.jpg", Idawriter, CC BY-SA 3.0, Commons: west
 *  m6 https://www.flickr.com/photos/bz3rk/10566972073/ and
 *  m7 https://www.flickr.com/photos/bz3rk/10566721466/, James Willamor,
 *     CC BY-SA 2.0: south-west, and south along Front Street
 * Night: windows glow; the masonry is unlit (no night photo found).
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, prism, capRing, arc, onFace, flatShape, extrudeShape, archShape, archBand } from './sea-tacoma-union-station'
import { box, grow, slabRing, panel, column } from './nash-tennessee-state-capitol'
import { writeLod, slab, parapet } from './ilm-federal-courthouse'

const X0 = -7, X1 = 26.2, Y0 = -21.9, Y1 = -1.7 // the tower's walls
const CX0 = 7.6, CX1 = 11.7, CY = -8 // the light court
const LIFT = 0.3 // heights below are from the south-west pavement; the lowest ground, at the north-west corner, is this much lower
const FRONT = 4.65 // the entrance floor, a step above Front Street
const BASE = 14.8, SHAFT = 15.6, TERRA = 37.9, CORN = 44.6, ROOF = 46.2, EDGE = 46.7
const STOREY = 3.27, WH = 1.9 // storey and window heights
const SILLS = [15.85, ...[0, 1, 2, 3, 4, 5].map((k) => 19.1 + k * STOREY), 38.75, 41.95]
const TOWER: XY[] = [[X0, Y0], [X1, Y0], [X1, Y1], [CX1, Y1], [CX1, CY], [CX0, CY], [CX0, Y1], [X0, Y1]]

function build(D: boolean) {
  const brick = new Part(), pale = new Part(), copper = new Part(), win = new Part(), roof = new Part(), ox = new Part()

  // ---------------------------------------------------------------- the shaft
  prism(brick, null, TOWER, SHAFT, EDGE)
  parapet(brick, TOWER, ROOF, EDGE, 0.35)
  capRing(roof, grow(TOWER, -0.35), ROOF)
  // the court below the shaft, and the back of the base
  const south: Face = { o: [X0, Y0, 0], n: [0, -1] }, east: Face = { o: [X1, Y0, 0], n: [1, 0] }
  const west: Face = { o: [X0, Y1, 0], n: [-1, 0] }, north: Face = { o: [X1, Y1, 0], n: [0, 1] }
  const LS = X1 - X0, LE = Y1 - Y0

  /** One storey's group of windows, one panel or its real lights. */
  const group = (f: Face, s: number, n: number, z: number, d = 0) => {
    const pitch = 1.5, w = 1.16
    if (!D) { panel(win, f, s, (n - 1) * pitch + w, z, z + WH, d + 0.06); return }
    for (let k = 0; k < n; k++) panel(win, f, s + (k - (n - 1) / 2) * pitch, w, z, z + WH, d + 0.06)
  }
  const disc = (p: Part, f: Face, s: number, z: number, r: number, d0: number, d1: number, n = 12) => extrudeShape(p, f, arc(s, z, r, 0, 360, n).slice(0, -1), d0, d1)
  const lozenge = (p: Part, f: Face, s: number, z: number, r: number, d: number) => flatShape(p, f, [[s - r, z], [s, z - r], [s + r, z], [s, z + r]], d)

  // ---------------------------------------------------------------- the two street fronts (m1, m2)
  const T = 0.15 // how far the terracotta stands out from the brick
  const fronts: { f: Face; a: number; b: number; groups: [number, number][] }[] = [
    { f: south, a: 1, b: LS + T, groups: [-2, -1, 0, 1, 2].map((k) => [16.8 + k * 5.76, 3]) },
    { f: east, a: -T, b: LE, groups: [[LE / 2 - 5.4, 2], [LE / 2, 3], [LE / 2 + 5.4, 2]] },
  ]
  for (const { f, a, b, groups } of fronts) {
    const gw = (n: number) => (n - 1) * 1.5 + 1.16
    // the pale course over the first office storey, and the pale sill course under it
    slab(pale, f, a - (f === south ? 1 : 0), b, 17.85, 18.3, 0, 0.16)
    // the terracotta storeys: band, ground, piers
    slab(pale, f, a, b, TERRA + 0.7, CORN, 0, T)
    slab(pale, f, a - (f === south ? 0.1 : 0), b + (f === south ? 0.2 : 0), TERRA, TERRA + 0.7, 0, 0.38)
    groups.forEach(([s, n], gi) => {
      SILLS.forEach((z, r) => {
        const d = z > TERRA ? T : 0
        group(f, s, n, z, d)
        if (r >= 1 && r <= 6) {
          // the terracotta spandrel under each window group
          slab(pale, f, s - gw(n) / 2 - 0.1, s + gw(n) / 2 + 0.1, z - 0.8, z - 0.08, 0, 0.1)
          if (D) {
            if ((gi + r) % 2) lozenge(ox, f, s, z - 0.44, 0.27, 0.13)
            else disc(pale, f, s, z - 0.46, 0.4, 0.1, 0.24, 10)
            slab(pale, f, s - gw(n) / 2 - 0.1, s + gw(n) / 2 + 0.1, z - 0.12, z, 0, 0.18)
          }
        }
        if (D && r === 8) for (let k = 0; k < n; k++) disc(pale, f, s + (k - (n - 1) / 2) * 1.5, z - 0.65, 0.22, T, T + 0.1, 8)
      })
    })
    // the pendants and roundels hanging from the band at every pier
    const c = groups.map(([s, n]) => [s - gw(n) / 2, s + gw(n) / 2])
    const piers = [c[0][0] - 0.95, ...c.slice(1).map((g, i) => (g[0] + c[i][1]) / 2), c[c.length - 1][1] + 0.95]
    const ends = [a + 0.55, b - 0.7]
    for (const s of [...piers, ...ends]) {
      slab(pale, f, s - 0.24, s + 0.24, TERRA - 1.5, TERRA, 0, 0.32)
      disc(ox, f, s, TERRA + 0.33, 0.25, 0.38, 0.42, D ? 12 : 8)
      if (D) { slab(pale, f, s - 0.55, s + 0.55, TERRA + 0.7, CORN - 0.6, T, T + 0.1); slab(pale, f, s - 0.68, s + 0.68, CORN - 0.6, CORN - 0.1, T, T + 0.2) }
    }
    if (D && f === east) for (const s of [1.75, LE - 1.75]) { // the wreaths at the corners (m2)
      extrudeShape(pale, f, archRing(s, TERRA - 0.95, 0.62, 0.95), 0, 0.22)
      disc(pale, f, s, TERRA - 0.95, 0.62, 0, 0.12, 16)
    }
    if (D) for (let s = a + 0.5; s < b - 0.2; s += 0.72) slab(pale, f, s - 0.17, s + 0.17, CORN - 0.02, CORN + 0.38, T, 0.62) // dentils
  }
  function archRing(s: number, z: number, r0: number, r1: number): XY[] {
    // a full ring as one outline with a hairline slit
    return [...arc(s, z, r1, -89.5, 269.5, 18), ...arc(s, z, r0, 269.5, -89.5, 18)]
  }

  // ---------------------------------------------------------------- cornice and copper cresting, along both streets
  const ell = (o: number, i: number): XY[] => [[X0, Y0 - o], [X1 + o, Y0 - o], [X1 + o, Y1], [X1 - i, Y1], [X1 - i, Y0 + i], [X0, Y0 + i]]
  slabRing(pale, ell(0.5, 0.4), CORN, CORN + 0.4, null)
  slabRing(pale, ell(0.95, 0.4), CORN + 0.4, CORN + 0.8, null)
  slabRing(pale, ell(1.2, 0.4), CORN + 0.8, CORN + 1.25)
  slabRing(copper, ell(1.0, 0.35), CORN + 1.25, 46.75)
  {
    const step = D ? 1.15 : 2.3, h = D ? 0.55 : 0.6
    const crest = (f: Face, L: number) => {
      const n = Math.round(L / step), w = (L / n) * (D ? 0.3 : 0.4)
      for (let k = 0; k <= n; k++) {
        const s = Math.min(L - w, Math.max(w, (L * k) / n)), e = k === 0 || k === n ? 1.35 : 1
        extrudeShape(copper, f, [[s - w, 46.7], [s + w, 46.7], [s + w * 0.8, 46.7 + h * 0.6 * e], [s, 46.7 + h * e], [s - w * 0.8, 46.7 + h * 0.6 * e]], -0.22, 0)
        flatShape(copper, { o: onFace(f, 0, 0, -0.22), n: [-f.n[0], -f.n[1]] }, [[-s - w, 46.7], [-s + w, 46.7], [-s + w * 0.8, 46.7 + h * 0.6 * e], [-s, 46.7 + h * e], [-s - w * 0.8, 46.7 + h * 0.6 * e]])
      }
    }
    crest({ o: [X0, Y0 - 1, 0], n: [0, -1] }, LS + 1)
    crest({ o: [X1 + 1, Y0 - 1, 0], n: [1, 0] }, LE + 1)
  }

  // ---------------------------------------------------------------- the plain brick sides (m4, m5, m6)
  for (const z of SILLS.slice(1)) {
    for (const [s, n] of [[LE / 2 - 5.6, 2], [LE / 2, 3], [LE / 2 + 5.6, 2]]) group(west, s, n, z)
    for (const s of [2.3, 5.4, 9.3, 12.4]) { group(north, s, 1, z); group(north, LS - s, 1, z) } // the two blocks either side of the court
    if (D) { // the court's stair landings
      if (z < TERRA) box(pale, CX0 + 0.05, CY + 0.05, CX1 - 0.05, CY + 2, z - 0.9, z + 0.25)
      group({ o: [CX1, Y1, 0], n: [-1, 0] }, 1.7, 1, z)
    }
  }
  // the arched bridge across the mouth of the court (m4)
  {
    const f: Face = { o: [CX1, Y1, 0], n: [0, 1] }, w = CX1 - CX0, z = 33.6
    const inner = arc(w / 2, z - 1.35, w / 2 * 1.02, 170, 10, 8).map(([s, q]): XY => [Math.min(w, Math.max(0, s)), z - 0.4 + (q - z + 1.35) * 0.45])
    const shape: XY[] = [[0, z + 1.4], [0, z - 0.4], ...inner.slice(1, -1), [w, z - 0.4], [w, z + 1.4]]
    extrudeShape(pale, f, shape, -0.6, 0)
    flatShape(pale, { o: [CX0, Y1 - 0.6, 0], n: [0, -1] }, shape.map(([s, q]): XY => [w - s, q]), 0)
  }

  // ---------------------------------------------------------------- roof houses (lidar, m4, m6)
  box(brick, 12.1, -7, 20.5, Y1, ROOF, 49.7, roof)
  box(roof, 1.4, -12, 6.2, -2.6, ROOF, 49.2)
  if (D) { box(roof, 14, -12.6, 20, -9.4, ROOF, 48.4); box(roof, -5.6, -13.8, -3.6, -10.2, ROOF, 48.2) }

  // ---------------------------------------------------------------- the stone base (m1, m2)
  const B = 0.25, bx = X1 + B, by = Y0 - B, m = (Y0 + Y1) / 2, hw = 6.8, dep = 2.3, LINT = 12.7
  const base: XY[] = [[X0, by], [bx, by], [bx, Y1], [X0, Y1]]
  const notch: XY[] = [[X0, by], [bx, by], [bx, m - hw], [bx - dep, m - hw], [bx - dep, m + hw], [bx, m + hw], [bx, Y1], [X0, Y1]]
  prism(pale, null, base, -LIFT, FRONT); capRing(pale, base, -LIFT, false); capRing(pale, base, FRONT)
  prism(pale, null, notch, FRONT, LINT)
  slabRing(pale, base, LINT, BASE)
  const corn = (z0: number, z1: number, o: number) => slabRing(pale, [[X0, by - o], [bx + o, by - o], [bx + o, Y1], [X0, Y1]], z0, z1)
  corn(12.75, 13.05, 0.18)
  corn(BASE, BASE + 0.35, 0.45)
  corn(BASE + 0.35, SHAFT, 0.8)
  const bs: Face = { o: [X0, by, 0], n: [0, -1] }, be: Face = { o: [bx, by, 0], n: [1, 0] }, back: Face = { o: [bx - dep, by, 0], n: [1, 0] }
  if (D) for (const [f, L] of [[bs, LS + B], [be, LE + B]] as [Face, number][]) for (let s = 0.6; s < L; s += 1.44) slab(pale, f, s - 0.3, s + 0.3, BASE + 0.08, BASE + 0.35, 0.4, 0.75) // mutules
  // the five arched windows on Chestnut Street
  for (let k = -2; k <= 2; k++) {
    const s = 16.8 + k * 5.76
    extrudeShape(pale, bs, archBand(s, 10.45, 1.65, 2.05, 5.2, D ? 14 : 8), 0, 0.18)
    flatShape(win, bs, archShape(s, 3.3, 5.2, 10.45, D ? 14 : 8), 0.05)
    slab(pale, bs, s - 2.05, s + 2.05, 4.75, 5.2, 0, 0.25)
    if (D) {
      slab(pale, bs, s - 1.65, s + 1.65, 10.2, 10.5, 0.05, 0.14)
      for (const e of [-0.55, 0.55]) slab(pale, bs, s + e - 0.07, s + e + 0.07, 5.2, 10.2, 0.05, 0.11)
      slab(pale, bs, s - 0.3, s + 0.3, 11.95, 12.75, 0, 0.36)
    }
  }
  for (let k = -2.5; k <= 2.5; k++) { const s = 16.8 + k * 5.76; slab(pale, bs, s - 0.5, s + 0.5, -LIFT, LINT + 0.05, 0, 0.14) }
  // the entrance: two Doric columns in a recess, a door under an arched window, side doors (m2)
  for (const e of [-1, 1]) column(pale, pale, bx - 0.95, m + e * 3.1, 0.82, FRONT, LINT, { capH: 0.75, base: 0, flare: true, segs: D ? 20 : 12, ax: 2.0, ay: 1.75 })
  {
    const s = m - by, z = FRONT
    panel(ox, back, s, 2.2, z, z + 3.9, 0.08)
    for (const e of [-1, 1]) slab(pale, back, s + e * 1.45 - 0.35, s + e * 1.45 + 0.35, z, z + 4.3, 0, 0.2)
    slab(pale, back, s - 2.1, s + 2.1, z + 4.3, z + 4.85, 0, 0.42)
    flatShape(win, back, archShape(s, 3.6, z + 4.95, 10.1, D ? 14 : 8), 0.05)
    if (D) extrudeShape(pale, back, archBand(s, 10.1, 1.8, 2.1, z + 4.95, 14), 0, 0.12)
    for (const e of [-1, 1]) {
      panel(ox, back, s + e * 5.0, 1.6, z, z + 3.7, 0.08)
      if (D) panel(pale, back, s + e * 5.0, 2.2, z, z + 4.1, 0.04)
      panel(win, back, s + e * 5.0, 1.6, 9.8, 11.7, 0.06)
    }
    if (D) for (let k = 0; k < 2; k++) slab(pale, be, s - hw + 0.4, s + hw - 0.4, FRONT - 1, FRONT - k * 0.15, 0, 0.35 + k * 0.35)
  }

  // ---------------------------------------------------------------- the low west annex and its link (lidar, m2, m5)
  {
    const A: XY[] = [[-20.3, by], [X0, by], [X0, Y1], [-5.1, Y1], [-5.1, 3.1], [-10.4, 3.1], [-10.4, 16.2], [-20.3, 16.2]]
    prism(pale, null, A, -LIFT, 14.9); capRing(pale, A, -LIFT, false)
    parapet(pale, A, 13.65, 14.9, 0.4)
    capRing(roof, grow(A, -0.4), 13.65)
    const C: XY[] = [[-20.3, by - 0.45], [X0, by - 0.45], [X0, by + 0.35], [-20.3, by + 0.35]]
    slabRing(pale, C, 14.3, 15.0)
    box(brick, -14.9, Y1, -5.16, 3.04, 13.65, 16.5, roof)
    const fs: Face = { o: [-20.3, by, 0], n: [0, -1] }, fw: Face = { o: [-20.3, 16.2, 0], n: [-1, 0] }, fn: Face = { o: [-10.4, 16.2, 0], n: [0, 1] }
    for (const s of [2.6, 5.4, 8.2, 11.0]) { panel(win, fs, s, 1.5, 9.9, 11.9, 0.06); panel(win, fs, s, 1.5, 4.2, 8.5, 0.06) }
    slab(pale, fs, 0, 13.3, 12.75, 13.05, 0, 0.18)
    for (let k = 0; k < 9; k++) panel(win, fw, 2.4 + k * 4.2, 1.5, 10.6, 12.5, 0.06)
    for (const s of [2.5, 5, 7.5]) panel(win, fn, s, 1.4, 10.6, 12.5, 0.06)
  }
  for (const p of [brick, pale, copper, win, roof, ox]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT

  return writeLod('ilm-murchison-building', 'Murchison Building', [
    { part: brick, material: finish('murchison-brick', 0xab9680) },
    { part: pale, material: finish('murchison-terracotta', 0xece1c9) },
    { part: copper, material: finish('murchison-copper', 0x8fc4ac) },
    { part: win, material: PALETTE.window },
    { part: roof, material: PALETTE.roof },
    { part: ox, material: finish('murchison-oxblood', 0x86504a) },
  ], { bearing: 354.4, height: 50, replaces: ['way/683966744'] }, D)
}
if (import.meta.main) { await build(false); await build(true) }
