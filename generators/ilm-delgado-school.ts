/**
 * Delgado School, 2002 Colwell Avenue, Wilmington, North Carolina, now the
 * Sgt. Eugene Ashley Center: procedural, CC0-1.0. Low and detail GLBs.
 * bun generators/ilm-delgado-school.ts
 *
 * Identity: OSM way/973609394 (unnamed). The National Register nomination
 * (NH1637, 2001, "Delgado School", also Washington Catlett School; Commons
 * and the federal list misspell it "Delgrado") has a site plan of this E
 * shaped outline, "# 2002", on the south side of Colwell Avenue; its text
 * gives the lot as 1930 Colwell. Wide photo p1 is taken from Colwell and
 * Bunting, across the street. Commons' coordinates are 180 m off. The metal
 * warehouse next door (way/973609393) is separate. In use: Good Shepherd's
 * programme page (read December 2026) lists the Ashley Center, housing for
 * veterans, in "the historic Washington-Catlett School".
 * Built 1914 (James F. Gause Jr.), auditorium 1924, end wings 1938, kitchen
 * 1953. All of it joins above ground and is modelled.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 29: the front
 * faces +y, to Colwell Avenue; +x is its left end seen from the street.
 * Origin: the OSM outline's centroid. The outline is turned 2.5 degrees from
 * the lidar and the street; the lidar is followed.
 *
 * MEASURED, lidar (USGS 3DEP NC_HurricaneFlorence_2_2020, public domain),
 * above ground at 0.75: eaves edges and plan of every wing, eaves 5.65, roof
 * slope 0.31, flat decks 7.25, auditorium eaves 6.85, slope 0.5, deck 8.8,
 * pediment ridge 7.9. Wall lines: lidar less 0.6 m, checked on the site plan.
 * PHOTO-SCALED (cameras solved on the lidar, good to about 0.4 m): all of the
 * front's openings, pilasters, columns, frieze, water table and steps.
 * ESTIMATED: the front's west half behind a tree repeats the east half (p1
 * shows parts of both window groups and the end single; a sliver of the
 * second small window's keystone shows in p2).
 * NO OPEN PHOTO: both ends, the rear, the courts and the auditorium walls,
 * left plain. The nomination describes windows, porches and ramps there
 * without counts or places.
 *
 * Photos (evidence, Wikimedia Commons), 29 September 2016, all Coreymchandler, CC BY-SA 4.0:
 *  p1 https://commons.wikimedia.org/wiki/File:Delgrado_School_wide_shot.jpg
 *  p2 https://commons.wikimedia.org/wiki/File:Delgrado_School_Medium_shot.jpg
 *  p3 https://commons.wikimedia.org/wiki/File:Delgrado_School_Close_up.jpg
 *  p4 https://commons.wikimedia.org/wiki/File:Delgrado_School.jpg (portico)
 *  p5 https://commons.wikimedia.org/wiki/File:Delgrado_School_Sign.jpg (names, dates)
 * Aerial: USGS NAIP (public domain): grey slopes round white flat decks.
 * Look-only: the nomination's photograph of the front from the east, about
 * 2000, https://files.nc.gov/historic-preservation/nr/NH1637.pdf. Its stepped
 * roof parapet is gone in p1 and in the lidar.
 * Left out: the lawn sign, flagpole, downspouts, handrail, shrubs.
 * Night: windows and doorway lit; no floodlight evidence.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, rect, prism, arc, flatShape, extrudeShape, lathe } from './sea-tacoma-union-station'
import { box, panel, quadO, triO, slabRing, grow } from './nash-tennessee-state-capitol'
import { prismY } from './ral-holy-name-of-jesus-cathedral'
import { writeLod, slab } from './ilm-federal-courthouse'

const WT = 0.55, WT1 = 0.8 // cast stone water table
const FR = 4.85, EA = 5.45, EAVE = 5.65, OV = 0.6
const XC = 0.4 // the portico's axis
const RW = 2.15, BACK = 12.0 // half width and back wall of the recessed porch
const YP = 14.0, YM = 12.55, YW = 12.95 // pavilion, 1914 wall, 1938 wings

type Box = [number, number, number, number]
/** A hipped roof over an eaves rectangle, cut off by a flat deck where it reaches `top`. */
function hip(slope: Part, deck: Part, [x0, y0, x1, y1]: Box, ze: number, k: number, top: number) {
  const run = Math.min((top - ze) / k, (x1 - x0) / 2, (y1 - y0) / 2), z = ze + run * k
  const o = rect(x0, y0, x1, y1), i = rect(x0 + run, y0 + run, x1 - run, y1 - run)
  o.forEach((a, n) => {
    const m = (n + 1) % 4, b = o[m], c = i[m], d = i[n]
    if (Math.hypot(c[0] - d[0], c[1] - d[1]) < 1e-6) slope.tri([a[0], a[1], ze], [b[0], b[1], ze], [c[0], c[1], z])
    else quadO(slope, [a[0], a[1], ze], [b[0], b[1], ze], [c[0], c[1], z], [d[0], d[1], z], [0, 0, 1])
  })
  if (x1 - x0 - 2 * run > 0.01 && y1 - y0 - 2 * run > 0.01) deck.quad([...i[0], z], [...i[1], z], [...i[2], z], [...i[3], z])
}

async function build(D: boolean) {
  const brick = new Part(), trim = new Part(), roof = new Part(), win = new Part(), stone = new Part(), door = new Part()

  // -------------------------------------------------- walls, frieze, eaves and roofs
  const wing = ([x0, y0, x1, y1]: Box, top = 7.25, notch = false) => {
    const w = rect(x0, y0, x1, y1)
    // the porch is cut back into the 1914 front
    prism(brick, null, notch ? [w[0], w[1], w[2], [XC + RW, y1], [XC + RW, BACK], [XC - RW, BACK], [XC - RW, y1], w[3]] : w, 0, FR)
    slabRing(stone, grow(w, 0.07), WT, WT1)
    prism(trim, null, grow(w, 0.05), FR, EA)
    if (D) slabRing(trim, grow(w, 0.12), FR, FR + 0.12)
    slabRing(trim, grow(w, OV), EA, EAVE, null)
    hip(roof, trim, [x0 - OV, y0 - OV, x1 + OV, y1 + OV], EAVE, 0.31, top)
  }
  wing([-23.3, -3.8, 26.6, YM], 7.25, true) // the 1914 front and its corridor
  wing([17.8, -11.8, 26.62, YW]) // east front room
  wing([16.2, -11.82, 26.61, 6]) // east wing
  wing([-25.9, 5.2, -15.9, YW]) // west front room
  wing([-23.32, -20.4, -15.4, 7]) // west wing, with the kitchen
  // the auditorium: taller, no water table or frieze
  const A = rect(-6.5, -18.4, 7.2, 4)
  prism(brick, null, A, 0, 6.6)
  slabRing(trim, grow(A, 0.5), 6.6, 6.85, null)
  hip(roof, trim, [-7, -18.9, 7.7, 4.5], 6.85, 0.5, 8.8)
  if (D) for (const y of [-12, -7.5, -3]) box(roof, 0.1, y - 0.4, 0.9, y + 0.4, 8.7, 9.2)

  // -------------------------------------------------- portico pavilion
  const F = (y: number): Face => ({ o: [0, y, 0], n: [0, 1] }) // s = -x
  const P = F(YP), HW = 5.7
  const X = (a: number) => XC + a
  for (const g of [-1, 1]) {
    const a = X(g * HW), b = X(g * RW)
    box(brick, Math.min(a, b), 11, Math.max(a, b), YP, 0, 4.95)
    // pilasters: at the corners and beside the columns, on stone blocks, under white capitals
    for (const [u, v] of [[4.9, HW + 0.1], [RW - 0.02, 2.95]]) {
      const l = Math.min(X(g * u), X(g * v)), r = Math.max(X(g * u), X(g * v))
      box(brick, l, YP - 0.6, r, YP + 0.12, WT1, 4.6)
      box(stone, l - 0.06, YP - 0.6, r + 0.06, YP + 0.2, 0.5, 1.1)
      box(trim, l - 0.06, YP - 0.6, r + 0.06, YP + 0.2, 4.55, D ? 4.75 : 4.95)
      if (D) box(trim, l - 0.14, YP - 0.6, r + 0.14, YP + 0.28, 4.75, 4.95)
    }
    slab(stone, P, -X(g * 3.9) - 1.0, -X(g * 3.9) + 1.0, WT, WT1, 0, 0.08)
    // Doric columns in antis
    const cx = X(g * 1.6), cy = YP - 0.3
    lathe(trim, cx, cy, [[0.3, 1.0], [0.3, 2.4], [0.25, 4.65]], D ? 20 : 10)
    if (D) lathe(trim, cx, cy, [[0.25, 4.65], [0.36, 4.8]], 20)
    box(trim, cx - 0.38, cy - 0.38, cx + 0.38, cy + 0.38, 4.78, 4.95)
    box(trim, cx - 0.4, cy - 0.4, cx + 0.4, cy + 0.4, 0.9, 1.03)
  }
  box(stone, X(-RW), 11, X(RW), YP, 0, 0.92) // porch floor
  box(trim, X(-RW), 11, X(RW), YP - 0.62, 4.83, 4.96) // ceiling
  const ST = D ? 5 : 3
  for (let i = 0; i < ST; i++) {
    const w = 2.9 + (1.6 * (ST - 1 - i)) / (ST - 1)
    box(stone, X(-w), YP - 0.1, X(w), YP + 0.45 + 0.34 * (5 / ST) * (ST - 1 - i), 0, (0.92 * (i + 1)) / ST - (i === ST - 1 ? 0.01 : 0))
  }
  // entablature
  box(trim, X(-HW - 0.12), 11, X(HW + 0.12), YP + 0.14, 4.95, 5.6)
  if (D) {
    for (let i = 0; i < 13; i++) { // triglyphs, 13 published, with a block over each
      const s = -X(-5.46 + 0.91 * i)
      for (const t of [-0.1, 0, 0.1]) slab(trim, P, s + t - 0.035, s + t + 0.035, 5.14, 5.5, 0.14, 0.19)
      slab(trim, P, s - 0.15, s + 0.15, 5.05, 5.1, 0.14, 0.19)
      slab(trim, P, s - 0.13, s + 0.13, 5.52, 5.6, 0.14, 0.5)
    }
  }
  // pediment: tympanum, raking cornice, and the roof running back into the slope
  const E0 = HW + 0.75, YE = YP + 0.6, RIDGE = 7.9, k = (RIDGE - EAVE) / E0
  box(trim, X(-E0), 11, X(E0), YE - 0.05, 5.6, 5.72)
  const tri = (h: number): XY[] => [[X(-E0), EAVE], [X(E0), EAVE], [X(0), EAVE + h]]
  prismY(trim, 9, YP + 0.14, tri(RIDGE - EAVE - 0.3))
  prismY(trim, YP, YE, [[X(-E0), EAVE], [X(0), RIDGE - 0.06], [X(E0), EAVE], [X(E0) - 0.95, EAVE], [X(0), RIDGE - 0.4], [X(-E0) + 0.95, EAVE]])
  prismY(roof, 9, YE + 0.04, [[X(-E0) - 0.05, EAVE - 0.02], [X(0), RIDGE], [X(E0) + 0.05, EAVE - 0.02], [X(E0) - 0.15, EAVE - 0.02], [X(0), RIDGE - 0.07], [X(-E0) + 0.15, EAVE - 0.02]])
  // its back end falls to the flat deck
  for (const g of [-1, 1]) triO(roof, [X(g * (E0 + 0.05)), 9, EAVE - 0.02], [X(0), 9, RIDGE], [X(0), 6.4, 7.2], [g * 0.3, -0.3, 1])
  if (D) for (const g of [-1, 1]) for (let i = 0; i < 7; i++) { // raking blocks
    const a = 0.5 + 0.72 * i, z = RIDGE - 0.4 - k * a * 1.03
    extrudeShape(trim, P, [[-X(g * a) - 0.13, z - 0.1 - g * k * 0.13], [-X(g * a) + 0.13, z - 0.1 + g * k * 0.13], [-X(g * a) + 0.13, z + 0.05 + g * k * 0.13], [-X(g * a) - 0.13, z + 0.05 - g * k * 0.13]], 0.14, 0.5)
  }
  // round window with four keystones and a petalled muntin
  const OZ = 6.7, os = -XC, n = D ? 24 : 12
  extrudeShape(trim, P, arc(os, OZ, 0.52, 0, 360, n).slice(0, -1), 0.14, 0.22)
  flatShape(win, P, arc(os, OZ, 0.34, 0, 360, n).slice(0, -1), 0.24)
  if (D) {
    for (const [a, b] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) slab(trim, P, os + a * 0.52 - 0.07, os + a * 0.52 + 0.07, OZ + b * 0.52 - 0.08, OZ + b * 0.52 + 0.08, 0.14, 0.28)
    slab(trim, P, os - 0.02, os + 0.02, OZ - 0.34, OZ + 0.34, 0.24, 0.26)
    slab(trim, P, os - 0.34, os + 0.34, OZ - 0.02, OZ + 0.02, 0.24, 0.26)
  }

  // -------------------------------------------------- windows
  /** Lights side by side in one white frame, between x0 and x1, over a stone sill. */
  const sash = (y: number, x0: number, x1: number, z0: number, z1: number, lights = 1, keys = false) => {
    const f = F(y), s0 = -x1, s1 = -x0, m = 0.2, w = (s1 - s0 - m * (lights - 1)) / lights
    slab(trim, f, s0 - 0.1, s1 + 0.1, z0 - 0.06, z1 + 0.1, 0, 0.06)
    slab(stone, f, s0 - 0.18, s1 + 0.18, z0 - 0.2, z0 - 0.06, 0, 0.12)
    for (let i = 0; i < lights; i++) {
      const c = s0 + w / 2 + i * (w + m), h = (z1 - z0) / 2
      if (!D) { panel(win, f, c, w, z0, z1, 0.09); continue }
      for (const j of [0, 1]) {
        const a = z0 + j * h + (j ? 0.03 : 0), b = z0 + (j + 1) * h - (j ? 0 : 0.03)
        panel(win, f, c, w, a, b, 0.09)
      }
    }
    if (keys) for (const [a, b, t] of [[s0 - 0.22, s0 + 0.02, 0.08], [(s0 + s1) / 2 - 0.13, (s0 + s1) / 2 + 0.13, 0.12], [s1 - 0.02, s1 + 0.22, 0.08]]) slab(stone, f, a, b, z1 + 0.1, z1 + 0.42, 0, t)
  }
  for (const g of [-1, 1]) {
    sash(YP, X(g * 3.95) - 0.46, X(g * 3.95) + 0.46, 2.1, 4.1, 1, true)
    const c = g > 0 ? 7.0 : -6.2
    sash(YM, c - 0.42, c + 0.42, 3.1, 4.1, 1, true)
  }
  sash(YM, 9.85, 16.4, 2.05, 4.72, 5)
  sash(YM, -15.0, -8.45, 2.05, 4.72, 5)
  for (const [c, g] of [[22.25, 1], [-20.9, -1]]) {
    sash(YW, c - 1.5, c + 1.5, 2.1, 4.72, 3)
    for (const u of [-1, 1]) sash(YW, c + u * 2.6 - 0.5, c + u * 2.6 + 0.5, 2.1, 4.72)
  }
  // doorway: panelled door, sidelights, transom of three
  const B = F(BACK), ds = -XC
  slab(trim, B, ds - 1.4, ds + 1.4, 0.92, 4.15, 0, 0.08)
  slab(door, B, ds - 0.47, ds + 0.47, 0.95, 3.2, 0.08, 0.13)
  panel(win, B, ds, 0.5, 2.1, 2.95, 0.16)
  for (const g of [-1, 1]) { panel(win, B, ds + g * 0.98, 0.44, 1.35, 3.2, 0.12); panel(win, B, ds + g * 0.98, 0.48, 3.45, 4.0, 0.12) }
  panel(win, B, ds, 1.2, 3.45, 4.0, 0.12)
  if (D) for (const s of [-1.45, -0.18, 1.1]) slab(stone, B, ds + s, ds + s + 0.35, 4.2, 4.6, 0, 0.1)

  await writeLod('ilm-delgado-school', 'Delgado School', [
    { part: brick, material: finish('delgado-brick', 0xb87d6b) },
    { part: trim, material: finish('delgado-white', 0xf4f2ec) },
    { part: roof, material: finish('delgado-shingle', 0x828c94) },
    { part: win, material: PALETTE.window },
    { part: stone, material: PALETTE.stone },
    { part: door, material: { ...PALETTE.entrance, color: 0xe6ebee } },
  ], { bearing: 29, height: D ? 9.2 : 8.8, replaces: ['way/973609394'] }, D)
}

if (import.meta.main) { await build(false); await build(true) }
