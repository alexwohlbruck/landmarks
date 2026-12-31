/**
 * Buffalo Presbyterian Church, 803 Sixteenth Street, Greensboro, North Carolina:
 * a brick meeting house of 1827 behind a Tuscan portico of 1919-20, between two
 * educational buildings joined to it by arcades. Original procedural geometry,
 * CC0-1.0.
 *
 *   bun generators/gso-buffalo-church.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 *
 * IDENTITY: OSM way/889418191 (unnamed) is the sanctuary with the western building,
 *   way/889418192 the eastern one. The nomination calls them one "symmetrical
 *   five-part brick plant" joined by arcades, so they are one model. Both ways trace
 *   satellite footprints; the state aerials bear them out to about a metre.
 * Frame: bearing 0; x east from the sanctuary's axis, y north from its old brick
 *   front, z up over the terrain grid's zero (236 m); BASE, the lowest ground at
 *   the walls (the west end, 3 m below the front lawn), becomes the model's 0.
 *
 * PUBLISHED, National Register nomination (Davyd Foard Hood, 2002),
 *   https://files.nc.gov/ncdcr/nr/GF0022.pdf: church of 1827 forty by sixty feet,
 *   three bays by five, lengthened forty-three feet and two bays in 1956, with a
 *   one-room gabled wing each side of the chancel (two windows in each gable end) and
 *   a shallow hip-roofed bay behind; portico of six columns, the end ones paired,
 *   triglyphs over the columns, round window in the pediment; three-bay arcades;
 *   Rachel Caldwell Building (1951-52) five bays wide with a pilastered doorway,
 *   marble panels, two dormers front and rear, chimney at the rear; David Caldwell
 *   Building (1966) the same to the street, with a lower block on the west, four
 *   windows south, three north, five west, and pairs of dormers.
 * ARCHITECTS (same source): Harry Barton (portico and remodelling, 1919-20),
 *   Richard Barber (Rachel Caldwell Building), Thomas P. Heritage (enlargement of
 *   1956, David Caldwell Building). Jacob Albright built the church of 1827.
 * PLAN: OSM and NC OneMap aerials of three flights (roof decks, dormers, chimney).
 * MEASURED: photos 1 and 2 solved together (45 points, mostly within 3 px) with the
 *   forty-foot front as the scale: columns, entablature, pediment, doors, windows,
 *   arcades and the eastern building's front. Heights share a doubt of 0.35 m, the
 *   cameras' height. Over the porch floor: column tops 5.5, eaves 6.5, ridge 11.
 * PHOTOS (evidence), Wikimedia Commons:
 *   1. "Buffalo Presbyterian Church.jpg", Upstateherd, 2015, CC BY-SA 4.0 (south-west)
 *   2. "Original portion of Buffalo Presbyterian Church.JPG", Rhpotter, CC BY-SA 3.0 (south)
 *   3. "Buffalo Presbyterian Church and Cemetery (Greensboro, North Carolina) 1.jpg",
 *      Rhpotter, CC BY-SA 3.0 (gable end of the north-east wing, and the rear bay)
 *   Aerials: NC OneMap 2012-15, 2016-19 and latest, "free and unrestricted use".
 *
 * NIGHT: the porch lantern glows; no night photo. BARE METAL: none, all is painted.
 * ESTIMATED: the western building's front, copied from the eastern one as the
 *   nomination says; the height of its western block and all windows but the front
 *   ones there; its front steps, run down to the map's ground; the rear wings' height (photo 3, +/- 0.5) and the rear bay's width.
 * LEFT OUT: handrails, the ramp at the west end of the porch, plaques, drainpipes,
 *   basement stairwells, garden wall, gravestones and planting.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { rect } from './gso-preyer-courthouse'
import { plate, turned } from './gso-woolworth'
import type { Pt } from './lettering'
import type { Part, V3 } from './mesh'
import { finish } from './palette'

const BASE = 1.5, ANCHOR: XY = [0, 10]
/** Porch floor, column tops, eaves, ridge. */
const FL = 5.4, CAP = 10.88, CZ = 11.95, RIDGE = 16.41
/** Brick half width, eave half width, rear wall, column line, portico's eave line. */
const HW = 6.1, EW = 6.55, REAR = 30.4, COL = -2.57, FRONT = -3.74
const COLS = [-5.8, -4.82, -1.55, 1.55, 4.82, 5.8]
type Row = readonly [number, number]

function build(D: boolean) {
  const base = {
    old: finish('old-brown-brick', 0x8f6453), brick: finish('red-brick', 0xa95c4d), white: finish('white-paint', 0xf3f0e8),
    window: { name: 'window', color: 0x73848f, roughness: 0.35 }, roof: finish('dark-shingle', 0x747a81), shutter: finish('black-shutter', 0x4a4f57),
  }
  const k = new Kit(D ? { ...base, stone: finish('porch-stone', 0xc9b795), gravel: finish('gravel-roof', 0xc3b5a2), marble: finish('marble-panel', 0xdcdcd8), lantern: finish('neon-lantern', 0xe9e4d2) } : base, 'brick', D)
  if (!D) Object.assign(k.parts, { stone: k.parts.white, gravel: k.parts.roof, marble: k.parts.white, lantern: k.parts.white })
  const P = k.parts, wall = (a: XY, b: XY) => k.wall(a, b)
  /** A quad turned to face `n`. */
  const facing = (p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const f = (u[1] * v[2] - u[2] * v[1]) * n[0] + (u[2] * v[0] - u[0] * v[2]) * n[1] + (u[0] * v[1] - u[1] * v[0]) * n[2]
    if (f >= 0) p.quad(a, b, c, d); else p.quad(d, c, b, a)
  }
  const disc = (s: number, z: number, r: number, n: number): Pt[] => Array.from({ length: n }, (_, i) => [s + r * Math.cos((2 * Math.PI * i) / n), z + r * Math.sin((2 * Math.PI * i) / n)])

  // ---- Openings.
  /** White sash window; `bars` upright glazing bars in the detail model. */
  const sash = (w: Wall, s: number, half: number, [z0, z1]: Row, bars = 2) => {
    if (!D) { w.rect('white', s - half - 0.06, s + half + 0.06, z0 - 0.08, z1 + 0.06, 0.03); w.rect('window', s - half + 0.06, s + half - 0.06, z0 + 0.06, z1 - 0.06, 0.055); return }
    const g = half - 0.09, m = (z0 + z1) / 2
    w.rect('white', s - half, s + half, z0, z1, 0.04); w.block('white', s - half - 0.06, s + half + 0.06, z0 - 0.1, z0, 0, 0.1, true)
    w.rect('window', s - g, s + g, z0 + 0.06, z1 - 0.08, 0.055); w.rect('white', s - g, s + g, m - 0.03, m + 0.03, 0.075)
    for (let i = 1; i <= bars; i++) { const x = s - g + (2 * g * i) / (bars + 1); w.rect('white', x - 0.014, x + 0.014, z0 + 0.06, z1 - 0.08, 0.065) }
  }
  /** Splayed white lintel, with its keystone on the lower storey. */
  const lintel = (w: Wall, s: number, half: number, z: number, h: number, key: boolean) => {
    const pts: Pt[] = [[s - half, z], [s + half, z], [s + half + 0.13, z + h], ...(key ? [[s + 0.09, z + h], [s + 0.11, z + h + 0.09], [s - 0.11, z + h + 0.09], [s - 0.09, z + h]] as Pt[] : []), [s - half - 0.13, z + h]]
    plate(P.white, w, pts, 0.05, D ? 0 : 0.05)
  }
  const shuttered = (w: Wall, s: number, r: Row, h: number, key: boolean) => {
    sash(w, s, 0.44, r); lintel(w, s, 0.46, r[1], h, key)
    for (const e of [-1, 1]) { const [a, b] = [s + e * 0.47, s + e * 0.95].sort((p, q) => p - q); if (D) w.block('shutter', a, b, r[0] - 0.02, r[1] + 0.02, 0, 0.06, true); else w.rect('shutter', a, b, r[0], r[1], 0.05) }
  }
  /** Pair of white panelled leaves. */
  const leaves = (w: Wall, s: number, half: number, z0: number, z1: number) => {
    w.rect('white', s - half, s + half, z0, z1, 0.04)
    if (!D) return
    w.rect('marble', s - 0.012, s + 0.012, z0, z1, 0.05)
    for (const e of [-1, 1]) for (const [a, b] of [[0.06, 0.42], [0.47, 0.9]]) { const [p, q] = [s + e * 0.12, s + e * (half - 0.12)].sort((x, y) => x - y); w.rect('marble', p, q, z0 + (z1 - z0) * a, z0 + (z1 - z0) * b, 0.05) }
  }
  const LO: Row = [6.37, 8.29], UP: Row = [9.65, 11.22]

  // ---- Sanctuary: long walls, seven bays, the southern door opening on the arcade.
  const Y = Array.from({ length: 7 }, (_, i) => 2.95 + 3.23 * i)
  for (const e of [-1, 1]) {
    const w = e > 0 ? wall([HW, 0], [HW, REAR]) : wall([-HW, REAR], [-HW, 0]), s = (y: number) => (e > 0 ? y : REAR - y)
    w.rect('old', 0, w.L, BASE, CZ - 0.35)
    Y.forEach((y, i) => { shuttered(w, s(y), UP, 0.34, false); if (i) shuttered(w, s(y), LO, 0.4, true); else { leaves(w, s(2.62), 0.7, FL, 7.75); lintel(w, s(2.62), 0.72, 7.75, 0.4, true) } })
  }
  // Old front and rear gable.
  const f = wall([-HW, 0], [HW, 0]), at = (x: number) => x + HW
  f.rect('old', 0, f.L, BASE, CAP + 0.05)
  shuttered(f, at(0.03), LO, 0.4, true)
  for (const x of [-3.32, 0, 3.32]) shuttered(f, at(x), UP, 0.1, false)
  for (const x of [-2.79, 2.79]) {
    const s = at(x); leaves(f, s, 0.7, FL, 7.84); lintel(f, s, 0.74, 7.84, 0.36, true)
    if (!D) { f.block('white', s - 1.1, s + 1.1, 8.42, 8.72, 0, 0.42, true); continue }
    f.block('white', s - 0.95, s + 0.95, 8.24, 8.44, 0, 0.12, true); f.block('white', s - 1.14, s + 1.14, 8.44, 8.56, 0, 0.5, true); f.block('white', s - 0.96, s + 0.96, 8.56, 8.76, 0, 0.32)
    // Scrolled consoles.
    for (const c of [-0.84, 0.84]) { f.block('white', s + c - 0.09, s + c + 0.09, 8.05, 8.44, 0, 0.36, true); f.block('white', s + c - 0.08, s + c + 0.08, 7.72, 8.05, 0, 0.17, true); f.block('white', s + c - 0.1, s + c + 0.1, 7.5, 7.72, 0, 0.13, true) }
  }
  const slope = (RIDGE - CZ) / EW, under = 0.42
  plate(P.old, wall([HW, REAR], [-HW, REAR]), [[0, BASE], [2 * HW, BASE], [2 * HW, CZ - 0.2], [HW, RIDGE - 0.25], [0, CZ - 0.2]], 0)
  // Roof, its white eaves, and the raking cornices front and back.
  const Y0 = FRONT, Y1 = REAR + 0.35
  for (const e of [-1, 1]) {
    facing(P.roof, [0, Y0, RIDGE], [e * EW, Y0, CZ], [e * EW, Y1, CZ], [0, Y1, RIDGE], [e, 0, 1])
    // Gutter face and soffit.
    facing(P.white, [e * EW, Y0, CZ - 0.22], [e * EW, Y1, CZ - 0.22], [e * EW, Y1, CZ], [e * EW, Y0, CZ], [e, 0, 0])
    facing(P.white, [e * EW, Y0, CZ - 0.22], [e * EW, Y1, CZ - 0.22], [e * HW, Y1, CZ - 0.38], [e * HW, Y0, CZ - 0.38], [0, 0, -1])
    for (const [y, n, back] of [[Y0, -1, COL - 0.3], [Y1, 1, REAR]] as const) {
      const rake = (v: number, d0: number, d1: number, dy: number) => {
        const p = (x: number, d: number, q: number): V3 => [x, q, RIDGE - Math.abs(x) * slope - d]
        const x1 = e * EW
        facing(P.white, p(0, d0, v), p(x1, d0, v), p(x1, d1, v), p(0, d1, v), [0, n, 0])
        facing(P.white, p(0, d1, v), p(x1, d1, v), p(x1, d1, dy), p(0, d1, dy), [0, 0, -1])
      }
      if (D) { rake(y, 0, 0.2, y - n * 0.16); rake(y - n * 0.16, 0.2, under, back) } else rake(y, 0, under, back)
    }
  }
  // Eave boards run down the sides over the brick.
  if (D) for (const e of [-1, 1]) { const w = e > 0 ? wall([HW, 0], [HW, REAR]) : wall([-HW, REAR], [-HW, 0]); w.block('white', 0, w.L, CZ - 0.42, CZ - 0.3, 0, 0.12, true) }

  // ---- Portico.
  {
    const x = 6.08, y0 = COL - 0.42, r = rect(-x, x, y0, 0), z = CZ
    // Entablature: architrave, frieze, dentil bed and cornice.
    k.course(r, D ? [[0, CAP], [0, 11.06], [0.05, 11.06], [0.05, 11.12], [0, 11.12], [0, 11.55], [0.06, 11.55], [0.06, 11.7], [0.12, 11.7]] : [[0, CAP], [0, 11.55], [0.12, 11.7]], 'white')
    k.lid([...r].map(([a, b]) => [a, b] as XY), z, 'white')
    for (const w of [wall([-EW, FRONT], [EW, FRONT])]) { w.rect('white', 0, w.L, 11.76, z); w.level('white', 0, w.L, 11.76, -1.2, 0, false); w.level('white', 0, w.L, z, -1.2, 0) }
    for (const e of [-1, 1]) facing(P.white, [e * EW, FRONT, 11.7], [e * EW, 0.4, 11.7], [e * HW, 0.4, 11.7], [e * HW, FRONT, 11.7], [0, 0, -1])
    // Porch ceiling, just over the architrave's foot.
    facing(P.white, [-x, y0, CAP + 0.02], [x, y0, CAP + 0.02], [x, 0, CAP + 0.02], [-x, 0, CAP + 0.02], [0, 0, -1])
    const w = wall([-x, y0], [x, y0]), s = (v: number) => v + x
    if (D) {
      for (const c of COLS) for (const o of [-0.1, 0, 0.1]) w.block('white', s(c) + o - 0.035, s(c) + o + 0.035, 11.12, 11.55, 0, 0.035)
      for (const c of COLS) w.block('white', s(c) - 0.15, s(c) + 0.15, 10.98, 11.06, 0, 0.045, true)
      for (const e of [-1, 1]) w.block('white', s(e * 5.31) - 0.27, s(e * 5.31) + 0.27, 11.22, 11.46, 0, 0.025)
      for (let i = 0; i < 46; i++) { const a = 0.06 + (i * (2 * x - 0.12)) / 46; w.block('white', a, a + 0.13, 11.57, 11.69, 0.06, 0.13, true) }
    }
    // Pediment and its round window.
    const t = wall([-EW, y0 + 0.05], [EW, y0 + 0.05]), c = EW, h = RIDGE - under + 0.05
    plate(P.white, t, [[0.55, z], [2 * EW - 0.55, z], [c, h]], 0)
    const n = D ? 20 : 12
    plate(P.white, t, disc(c, 13.66, 0.64, n), 0.05, 0); plate(P.window, t, disc(c, 13.66, 0.42, n), 0.07)
    if (D) {
      for (const [a, b] of [[0.66, 0], [-0.66, 0], [0, 0.66], [0, -0.66]]) t.block('white', c + a - 0.1, c + a + 0.1, 13.66 + b - 0.1, 13.66 + b + 0.1, 0, 0.09, true)
      for (const o of [-0.17, 0, 0.17]) { const q = Math.sqrt(0.42 ** 2 - o * o); t.rect('white', c + o - 0.015, c + o + 0.015, 13.66 - q, 13.66 + q, 0.08); t.rect('white', c - q, c + q, 13.66 + o - 0.015, 13.66 + o + 0.015, 0.08) }
      for (const e of [-1, 1]) for (let i = 0; i < 26; i++) { const u = 0.35 + i * 0.215, v = (a: number): number => RIDGE - under - a * slope; plate(P.white, t, [[c + e * u, v(u) - 0.13], [c + e * (u + 0.12), v(u + 0.12) - 0.13], [c + e * (u + 0.12), v(u + 0.12) + 0.02], [c + e * u, v(u) + 0.02]], 0.09, 0) }
    }
    /** The tapering shaft, smooth-shaded. */
    const shaft = (v: number) => {
      const n = 16, p = (i: number, r: number, h: number): V3 => [v + r * Math.cos((2 * Math.PI * i) / n), COL + r * Math.sin((2 * Math.PI * i) / n), h], m = (i: number) => p(i, 1, 0).map((c, j) => c - [v, COL, 0][j]) as V3
      for (const [r0, h0, r1, h1] of [[0.37, 5.74, 0.365, 7.4], [0.365, 7.4, 0.31, 10.45]]) for (let i = 0; i < n; i++) {
        const a = p(i, r0, h0), b = p(i + 1, r0, h0), c = p(i + 1, r1, h1), d = p(i, r1, h1), o = [0, 0]
        P.white.tri(a, b, c, o, o, o, [m(i), m(i + 1), m(i + 1)]); P.white.tri(a, c, d, o, o, o, [m(i), m(i + 1), m(i)])
      }
    }
    // Six Tuscan columns; square pilasters against the old front.
    for (const v of COLS) {
      if (D) {
        k.box(rect(v - 0.47, v + 0.47, COL - 0.47, COL + 0.47), FL, FL + 0.13, 'white')
        turned(P.white, [v, COL], [[0.46, 5.53], [0.46, 5.62], [0.4, 5.7], [0.37, 5.74]], 16, false); shaft(v)
        turned(P.white, [v, COL], [[0.31, 10.45], [0.36, 10.49], [0.36, 10.54], [0.31, 10.57], [0.31, 10.66], [0.42, 10.76]], 16, false)
        k.box(rect(v - 0.45, v + 0.45, COL - 0.45, COL + 0.45), 10.76, CAP, 'white', 'white', true)
      } else turned(P.white, [v, COL], [[0.46, FL], [0.46, 5.6], [0.37, 5.72], [0.32, 10.5], [0.44, CAP]], 9, false)
    }
    for (const e of [-1, 1]) {
      const p = (a: number, b: number, z0: number, z1: number, o = false) => { const [q, u] = [e * a, e * (HW + b - 0.05)].sort((m, l) => m - l); k.box(rect(q, u, -0.32 - b, 0.02), z0, z1, 'white', 'white', o) }
      p(5.48, 0, FL, CAP); if (D) { p(5.4, 0.08, FL, FL + 0.16); p(5.4, 0.1, 10.64, CAP - 0.01, true) }
    }
    // Floor, steps and brick cheeks.
    const PY = -3.55
    k.box(rect(-6.6, 6.6, PY, 0), FL - 0.18, FL, 'stone', 'stone', true)
    for (const [i, wl] of k.ring(rect(-6.5, 6.5, PY + 0.08, 0)).entries()) if (i !== 2) wl.rect('brick', 0, wl.L, BASE, FL - 0.18)
    for (const [a, b] of [[-6.6, -3.8], [5.2, 6.6]]) { k.box(rect(a + 0.08, b - 0.08, -4.5, PY + 0.1), BASE, FL - 0.18, 'brick'); k.box(rect(a, b, -4.58, PY + 0.02), FL - 0.18, FL, 'stone', 'stone', true) }
    const n2 = D ? 4 : 2
    for (let i = 1; i < n2; i++) k.box(rect(-3.88, 5.28, PY - (1.15 * i) / (n2 - 1), PY + 0.1), i === n2 - 1 ? BASE : FL - 0.15 * i - 0.2, FL - (0.6 * i) / n2, 'stone')
    if (D) { // Lantern over the middle window
      const y = -1.2, q = (b: number) => rect(-b, b, y - b, y + b)
      k.box(q(0.015), 9.3, CAP + 0.02, 'shutter'); k.box(q(0.13), 8.72, 9.1, 'lantern', 'shutter', true); k.box(q(0.18), 9.1, 9.16, 'shutter', 'shutter', true); k.box(q(0.08), 9.16, 9.3, 'shutter')
    }
  }
  // Pairs of small roof vents.
  if (D) for (const y of [3, 9.9, 16.6, 23.9]) for (const e of [-1, 1]) k.box(rect(e * 0.55 - 0.16, e * 0.55 + 0.16, y - 0.16, y + 0.16), RIDGE - 0.8, RIDGE - 0.12, 'shutter')

  // ---- Wings beside the chancel, and the shallow bay behind it.
  for (const e of [-1, 1]) {
    const x1 = e * 9.35, y0 = 24.4, y1 = 30.3, m = (y0 + y1) / 2, ez = 9.5, rz = 10.95, o = 0.3
    const w = e > 0 ? wall([x1, y0], [x1, y1]) : wall([x1, y1], [x1, y0]), L = w.L
    plate(P.old, w, [[0, BASE], [L, BASE], [L, ez], [L / 2, rz], [0, ez]], 0)
    for (const q of [0.27, 0.73]) shuttered(w, L * q, [6.45, 8.25], 0.38, true)
    const so = e > 0 ? wall([HW, y0], [x1, y0]) : wall([x1, y0], [-HW, y0]), no = e > 0 ? wall([x1, y1], [HW, y1]) : wall([-HW, y1], [x1, y1])
    for (const v of [so, no]) v.rect('old', 0, v.L, BASE, ez)
    leaves(so, so.L / 2, 0.5, 5.3, 7.5); lintel(so, so.L / 2, 0.52, 7.5, 0.38, true); shuttered(no, no.L / 2, [6.45, 8.25], 0.38, true)
    const k0 = (rz - ez) / (m - y0), xo = x1 + e * o
    for (const [y, n] of [[y0 - o, -1], [y1 + o, 1]] as const) {
      const z = ez - o * k0 + 0.1, zr = rz + 0.1
      facing(P.roof, [e * HW, y, z], [xo, y, z], [xo, m, zr], [e * HW, m, zr], [0, n, 1])
      facing(P.white, [e * HW, y, z - 0.2], [xo, y, z - 0.2], [xo, y, z], [e * HW, y, z], [0, n, 0])
      facing(P.white, [e * HW, y, z - 0.2], [xo, y, z - 0.2], [xo, m, zr - 0.2], [e * HW, m, zr - 0.2], [0, 0, -1])
      facing(P.white, [xo, y, z - 0.2], [xo, y, z], [xo, m, zr], [xo, m, zr - 0.2], [e, 0, 0])
    }
  }
  {
    const r = rect(-2.6, 2.6, REAR, REAR + 1.3), o = k.inset(r, -0.2), up = (q: XY[], z: number) => q.map(([x, y]): V3 => [x, y, z])
    k.ring(r).forEach((w, i) => { if (i) w.rect('old', 0, w.L, BASE, 8.4) })
    P.white.loft([up(r, 8.25), up(o, 8.25), up(o, 8.45)]); P.roof.loft([up(o, 8.45), up(rect(-1.8, 1.8, REAR - 0.2, REAR), 9.1)])
    leaves(wall([2.6, REAR + 1.3], [-2.6, REAR + 1.3]), 2.6, 0.5, 5.3, 7.5)
  }

  // ---- Arcades: three round arches a side, open front and back, under a low gable.
  const arcade = (e: number) => {
    const a = 6.1, b = 12.05, y0 = 0.95, y1 = 4.45, top = 8.92, r = 0.7, sp = 7.86, cs = e < 0 ? [7.12, 9.2, 11.28] : [7.05, 9.05, 11.05]
    for (const south of [true, false]) {
      const [x0, x1] = [e * a, e * b].sort((p, q) => p - q), w = south ? wall([x0, y0], [x1, y0]) : wall([x1, y1], [x0, y1]), s = (x: number) => (south ? x - x0 : x1 - x)
      const mid = cs.map((c) => s(e * c)).sort((p, q) => p - q), n = D ? 10 : 6
      const pts: Pt[] = [[0, top], [0, FL]]
      for (const c of mid) { pts.push([c - r, FL]); for (let i = 0; i <= n; i++) pts.push([c - r * Math.cos((Math.PI * i) / n), sp + r * Math.sin((Math.PI * i) / n)]); pts.push([c + r, FL]) }
      pts.push([w.L, FL], [w.L, top])
      plate(P.brick, w, pts, 0, -0.42, true)
      w.rect('brick', 0, w.L, BASE, FL); w.level('stone', 0, w.L, FL, -0.42, 0)
      w.block('white', 0, w.L, top - 0.05, top + 0.22, 0, 0.18, true)
      if (!D) continue
      for (const c of mid) plate(P.marble, w, [[c - 0.09, sp + r - 0.02], [c + 0.09, sp + r - 0.02], [c + 0.13, sp + r + 0.32], [c - 0.13, sp + r + 0.32]], 0.05, 0)
      for (let i = 0; i < 2; i++) plate(P.marble, w, disc((mid[i] + mid[i + 1]) / 2, 8.6, 0.17, 12), 0.03, 0)
      for (const [q, u] of [[0, mid[0] - r], [mid[0] + r, mid[1] - r], [mid[1] + r, mid[2] - r], [mid[2] + r, w.L]]) w.block('brick', q, u, 7.42, 7.62, 0, 0.05, true)
    }
    const zm = 9.75, ze = top + 0.2, m = (y0 + y1) / 2
    for (const [y, n] of [[y0 - 0.22, -1], [y1 + 0.22, 1]] as const) facing(P.roof, [e * a, y, ze], [e * b, y, ze], [e * b, m, zm], [e * a, m, zm], [0, n, 1])
    k.lid(rect(Math.min(e * a, e * b), Math.max(e * a, e * b), y0, y1), FL, 'stone')
    facing(P.white, [e * a, y0, top - 0.1], [e * b, y0, top - 0.1], [e * b, y1, top - 0.1], [e * a, y1, top - 0.1], [0, 0, -1])
  }
  arcade(-1); arcade(1)

  // ---- Educational buildings.
  const EV = 12.28
  /** Hipped roof cut off by a flat deck, over a white cornice. */
  const hip = (r: XY[], ev: number, deck: XY[], z: number, flat: string) => {
    const up = (q: XY[], y: number) => q.map(([a, b]): V3 => [a, b, y]), o = k.inset(r, -0.45), mid = k.inset(r, -0.12)
    P.white.loft(D ? [up(r, ev - 0.38), up(mid, ev - 0.38), up(mid, ev - 0.24), up(o, ev - 0.2), up(o, ev)] : [up(r, ev - 0.38), up(o, ev - 0.2), up(o, ev)])
    P.roof.loft([up(o, ev), up(deck, z)]); k.lid(deck, z, flat)
  }
  /** Pedimented louvre dormer on a slope rising along `d` from the eave edge at (x, y). */
  const dormer = (x: number, y: number, d: XY, round: boolean, z0: number, run: number, rise: number) => {
    const h = round ? 0.85 : 0.64, over = 0.14, u: XY = [d[1], -d[0]], p = (a: number, b: number, z: number): V3 => [x + u[0] * a + d[0] * b, y + u[1] * a + d[1] * b, z]
    const w = wall([x - u[0] * h, y - u[1] * h], [x + u[0] * h, y + u[1] * h]), S = rise / run
    const eave = z0 + (round ? 0.75 : 0.95), n = D ? 8 : 4
    const flip = w.n[0] * d[0] + w.n[1] * d[1] > 0, fw = flip ? wall(w.b, w.a) : w
    const arc: Pt[] = round ? Array.from({ length: n + 1 }, (_, i) => [h + h * Math.cos((Math.PI * i) / n), eave + 0.8 * Math.sin((Math.PI * i) / n)]) : [[2 * h, eave], [h, eave + 0.62], [0, eave]]
    plate(P.white, fw, [[0, z0 - 0.25], [2 * h, z0 - 0.25], ...arc], 0)
    if (D) for (let i = 0; i < 4; i++) fw.rect('marble', 0.18, 2 * h - 0.18, z0 + 0.12 + i * 0.19, z0 + 0.2 + i * 0.19, 0.02)
    // Cheeks and roof run back until they meet the slope.
    const back = (z: number) => (z - z0) / S
    for (const e of [-1, 1]) facing(P[round ? 'white' : 'old'], p(e * h, 0, z0 - 0.25), p(e * h, 0, eave), p(e * h, back(eave), eave), p(e * h, back(eave), eave), [u[0] * e, u[1] * e, 0])
    const top: [number, number][] = round ? arc.map(([a, z]) => [a - h, z]) : [[h + over, eave - 0.06], [0, eave + 0.68], [-h - over, eave - 0.06]]
    for (let i = 0; i + 1 < top.length; i++) {
      const [a, za] = top[i], [b, zb] = top[i + 1], m = (a + b) / 2
      facing(P[round ? 'white' : 'roof'], p(a, -over, za), p(b, -over, zb), p(b, back(zb), zb), p(a, back(za), za), [u[0] * m, u[1] * m, 1])
      if (!round && D) { facing(P.white, p(a, -over, za), p(b, -over, zb), p(b, -over, zb - 0.14), p(a, -over, za - 0.14), [-d[0], -d[1], 0]); facing(P.white, p(a, -over, za - 0.14), p(b, -over, zb - 0.14), p(b, 0, zb - 0.14), p(a, 0, za - 0.14), [0, 0, -1]) }
    }
  }
  const RL: Row = [6.25, 8.06], RU: Row = [9.81, 11.4]
  /** The five-bay front shared by both buildings, centred on x = c. */
  const front = (w: Wall, s: number, ground: number) => {
    for (const o of [-4.72, -2.32, 0, 2.32, 4.72]) {
      sash(w, s + o, 0.5, RU, 3); if (!o) continue
      sash(w, s + o, 0.5, RL, 3); w.rect('marble', s + o - 0.48, s + o + 0.48, 8.84, 9.18, 0.03)
    }
    // Doorway: pilasters, frieze and pediment.
    w.block('white', s - 1.12, s + 1.12, 4.9, 8.72, 0, D ? 0.1 : 0.16)
    if (D) { for (const e of [-0.92, 0.92]) w.block('white', s + e - 0.17, s + e + 0.17, 5.9, 8.2, 0.1, 0.2); w.block('white', s - 1.2, s + 1.2, 8.2, 8.3, 0.1, 0.24, true); w.rect('marble', s - 0.5, s + 0.5, 5.95, 8.05, 0.12); plate(P.window, w, [[s - 0.3, 7.45], [s + 0.3, 7.45], [s + 0.26, 7.75], [s, 7.92], [s - 0.26, 7.75]], 0.135) } else w.rect('shutter', s - 0.45, s + 0.45, 7.45, 7.9, 0.18)
    const q: Pt[] = [[s - 1.5, 8.72], [s + 1.5, 8.72], [s, 9.42]]
    plate(P.white, w, q, 0.45, 0, false)
    for (const e of [-1, 1]) facing(P.roof, w.p(s + e * 1.56, 8.74, 0.5), w.p(s, 9.47, 0.5), w.p(s, 9.47, 0), w.p(s + e * 1.56, 8.74, 0), [w.u[0] * e, w.u[1] * e, 1.5])
    // Steps down to the ground, which falls to the west.
    const x = w.a[0] + s, y = w.a[1], n = Math.round((5.75 - ground) / (D ? 0.2 : 0.55))
    for (let i = 0; i < n; i++) k.box(rect(x - 1.3, x + 1.3, y - 1 - i * (D ? 0.24 : 0.6), i ? y - 0.9 - (i - 1) * (D ? 0.24 : 0.6) : y), BASE, 5.75 - ((5.75 - ground) * i) / n, D ? 'stone' : 'brick')
  }
  const courses = (r: XY[]) => { if (D) { k.course(r, [[0, 9.68], [0.03, 9.68], [0.03, 9.79], [0, 9.79]]); k.course(r, [[0, 11.5], [0.03, 11.5], [0.03, 11.9], [0, 11.9]]) } }
  { // Rachel Caldwell Building, east
    const x0 = 12.1, x1 = 25.6, y1 = 19.75, r = rect(x0, x1, 0.1, y1), W = k.ring(r)
    for (const w of W) w.rect('brick', 0, w.L, BASE, EV - 0.3)
    front(W[0], W[0].L / 2, 4.8)
    for (const i of [1, 3]) for (let j = 0; j < 5; j++) { const y = 2.3 + j * 3.77, s = i === 1 ? y : W[3].L - y; sash(W[i], s, 0.5, RU, 3); if (i === 1 || j > 1) sash(W[i], s, 0.5, RL, 3) }
    for (const s of [2, 4.4, 9.1, 11.5]) { sash(W[2], s, 0.5, RU, 3); sash(W[2], s, 0.5, RL, 3) }
    courses(r); hip(r, EV, rect(15.85, 21.65, 3.65, 16.2), 14.75, 'roof')
    k.box(rect(17.75, 20.1, y1 - 0.2, y1 + 0.55), BASE, 14.3, 'brick', 'white')
    for (const x of [16.8, 20.85]) { dormer(x, 0.75, [0, 1], false, 12.92, 4, 2.47); dormer(x, y1 - 0.55, [0, -1], false, 12.92, 4, 2.47) }
  }
  { // David Caldwell Building, west, and its lower block
    const x0 = -26.1, x1 = -12.1, y1 = 24, r = rect(x0, x1, 0.1, y1), W = k.ring(r)
    for (const w of W) w.rect('brick', 0, w.L, BASE, EV - 0.3)
    front(W[0], W[0].L / 2, 3)
    for (let j = 0; j < 6; j++) { const y = 2.3 + j * 3.88; sash(W[1], y, 0.5, RU, 3); if (j > 1) sash(W[1], y, 0.5, RL, 3) }
    for (const y of [2.3, 5.9]) for (const q of [RU, RL]) sash(W[3], W[3].L - y, 0.5, q, 3)
    for (let j = 0; j < 5; j++) for (const q of [RU, RL]) sash(W[2], 2.2 + j * 2.4, 0.5, q, 3)
    courses(r); hip(r, EV, rect(-22.7, -15.3, 3.65, 20.7), 14.75, 'gravel')
    for (const x of [-21.2, -17.05]) { dormer(x, 0.75, [0, 1], false, 12.92, 4, 2.47); dormer(x, y1 - 0.55, [0, -1], false, 12.92, 4, 2.47) }
    k.box(rect(-13.5, -12.6, 7.35, 8.25), 12.3, 14.9, 'brick', 'white')
    const b = rect(-37.25, x0, 8.1, y1), V = k.ring(b), ev = 9.75
    for (const i of [0, 2, 3]) V[i].rect('brick', 0, V[i].L, BASE, ev - 0.3)
    for (const q of [0.13, 0.38, 0.63, 0.88]) sash(V[0], V[0].L * q, 0.5, RL, 3)
    for (const q of [0.2, 0.5, 0.8]) sash(V[2], V[2].L * q, 0.5, RL, 3)
    for (let j = 0; j < 5; j++) sash(V[3], 1.7 + j * 3.12, 0.5, RL, 3)
    // Basement at the ground here: a door between broad windows.
    leaves(V[3], V[3].L / 2, 0.8, 1.75, 4.1); for (const e of [-1, 1]) sash(V[3], V[3].L / 2 + e * 4.1, 1.25, [2.4, 4.2], 5)
    const up = (q: XY[], z: number) => q.map(([a, c]): V3 => [a, c, z]), o = rect(-37.7, x0, 7.65, y1 + 0.45), d = rect(-33.6, x0, 11.9, 20.2)
    P.white.loft([up(b, ev - 0.38), up(o, ev - 0.2), up(o, ev)]); P.roof.loft([up(o, ev), up(d, EV)]); k.lid(d, EV, 'gravel')
    for (const y of [14.05, 18.1]) dormer(-36.7, y, [1, 0], true, 10.35, 4.1, 2.53)
    for (const x of [-30.9, -28]) { dormer(x, 8.65, [0, 1], true, 10.35, 4.1, 2.53); dormer(x, y1 - 0.55, [0, -1], true, 10.35, 4.1, 2.53) }
  }

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) { p.pos[i] -= BASE; p.pos[i - 1] -= ANCHOR[0]; p.pos[i + 1] += ANCHOR[1] }
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-buffalo-church', `gso-buffalo-church${d ? '.detail' : ''}.glb`, 0, 0)
