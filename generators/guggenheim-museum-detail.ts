/**
 * Solomon R. Guggenheim Museum, close-up model: original procedural
 * geometry, CC0-1.0. Run: bun generators/guggenheim-museum-detail.ts
 *
 * Same frame, placement and outline as `guggenheim-museum.ts`: x east into
 * the block, y uptown along Fifth Avenue, bearing 29. What it adds, from
 * street photographs of all four corners:
 * - the spiral in fine steps, with a rolled lower lip and a deep dark reveal;
 * - the skylight's twelve webs, their glazing bars and rings;
 * - the Monitor's upper band as it is built, an angular tray with a prow to
 *   the corner of 89th Street, over a ribbon of windows with half-round bars;
 * - its low clerestory under a dark, outward-leaning, many-sided roof edge;
 * - the museum's name along the avenue band, the columns, lobby glazing and
 *   doors in its shade, and the low garden walls;
 * - the annex's plaid of wide and narrow limestone panels, four slot windows
 *   to the avenue, the tall gridded window to 89th Street, and a real roof.
 * Estimated from the photographs: the tray's corners, the panel spacing
 * (narrow courses of 0.38 m every 2.4 m) and the lobby's plan.
 */
import { Part, type V3 } from './mesh'
import {
  arcXY, around, panes, faces, Face, fill, inset, lathe, letters, measure, parapet, rect, rim, rod, roll, shell, solid, TAU, turn, turned, unit,
  writeCloser, type Rect, type Turn, type XY,
} from './closer-kit'

const concrete = new Part(), limestone = new Part(), courses = new Part(), charcoal = new Part()
const sky = new Part(), glass = new Part(), metal = new Part(), roof = new Part(), sign = new Part(), entrance = new Part(), lamp = new Part()
const MAIN: XY = [0.2, -10.8], MONITOR: XY = [-5.7, 21.3]
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const round = (r: number, a: number, z: number, [cx, cy]: XY): V3 => [cx + r * Math.cos(a), cy + r * Math.sin(a), z]

// ---------------------------------------------------------------- rotunda
const zBand = 9.4, zRim = 27.1, zParapet = 22.6, REVEAL = 1.1, PITCH = 4.1, BAND = PITCH - REVEAL, LEAN = 0.16
const zTop = zParapet - REVEAL
const zFoot = 8.5 // the terrace behind the avenue band's parapet, where the spiral comes up
const face0 = (z: number) => 14.3 + 0.178 * (z - zBand)
const core = (z: number) => face0(z) - 1.35
const [FN, FZ] = unit(1, -LEAN)
function bandSection(lo: number): Turn[] {
  const b = clamp(lo, zFoot, zTop), t = clamp(lo + BAND, zFoot, zTop), h = t - b
  const face = (z: number) => face0(lo) + LEAN * (z - lo)
  const rb = Math.min(Math.max(0, 0.42 - (b - lo)), h * 0.4), rt = Math.min(0.2, h * 0.4)
  const top = roll(face(t - rt) - rt, t - rt, rt, 0, 90, 3, concrete)
  top[3] = { ...top[3], part: charcoal }
  return [
    turn(core(b) - 0.3, b, 0, -1, concrete),
    ...roll(face(b + rb) - rb, b + rb, rb, -90, 0, 4, concrete),
    turn(face(t - rt), t - rt, FN, FZ, concrete),
    ...top,
    turn(core(t) - 0.3, t, 0, 1),
  ]
}
{
  const lo0 = zFoot - BAND, turns = (zTop - lo0) / PITCH, steps = Math.ceil(turns * 80)
  lathe(concrete, MAIN, Array.from({ length: steps + 1 }, (_, i) => {
    const s = i / steps * turns
    return { a: 121 * Math.PI / 180 + s * TAU, pts: bandSection(lo0 + s * PITCH) }
  }))
}
turned(charcoal, MAIN, [turn(core(zFoot - 0.2), zFoot - 0.2, 1, -0.18), turn(core(zParapet + 0.2), zParapet + 0.2, 1, -0.18)], 64)
turned(concrete, MAIN, [turn(12.0, 0, 1, 0), turn(12.0, zBand, 1, 0)], 48)
const rimFace = (z: number) => 17.3 - LEAN * (zRim - 0.2 - z), ROOF = 26.1, CURB = 13.6
turned(concrete, MAIN, [
  turn(core(zParapet) - 0.3, zParapet, 0, -1),
  ...roll(rimFace(zParapet + 0.42) - 0.42, zParapet + 0.42, 0.42, -90, 0, 4),
  turn(17.3, zRim - 0.2, FN, FZ), ...roll(17.1, zRim - 0.2, 0.2, 0, 90, 3),
  turn(16.7, zRim, 0, 1), turn(16.7, zRim, -1, 0), turn(16.7, ROOF, -1, 0),
  turn(16.7, ROOF, 0, 1, roof), turn(CURB, ROOF, 0, 1), turn(CURB, ROOF, 1, 0), turn(CURB, 26.9, 1, 0),
  turn(CURB, 26.9, 0, 1), turn(CURB - 0.5, 26.9, 0, 1),
], 80)
{
  // The skylight: twelve flat petals of glass between concrete webs.
  const D = 12, prof: XY[] = [[CURB - 0.5, 26.9], [11.4, 28.2], [9, 29.3], [6, 30.1], [3, 30.6], [0, 30.8]]
  const p = (k: number, i: number) => round(prof[k][0], i / D * TAU, prof[k][1], MAIN)
  const between = (a: V3, b: V3, t: number): V3 => [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * t) as V3
  for (let i = 0; i < D; i++) for (let k = 0; k + 1 < prof.length; k++) {
    if (k + 2 < prof.length) sky.quad(p(k, i), p(k, i + 1), p(k + 1, i + 1), p(k + 1, i))
    else sky.tri(p(k, i), p(k, i + 1), p(k + 1, i))
    const up: V3 = [Math.cos(i / D * TAU) * 0.35, Math.sin(i / D * TAU) * 0.35, 1]
    rod(concrete, p(k, i), p(k + 1, i), up, k < 3 ? 0.5 : 0.36, 0.3)
    if (k < 4) {
      for (const t of k < 2 ? [1 / 3, 2 / 3] : [1 / 2])
        rod(metal, between(p(k, i), p(k, i + 1), t), between(p(k + 1, i), p(k + 1, i + 1), t), up, 0.12, 0.1)
      if (k) rod(metal, p(k, i), p(k, i + 1), up, 0.16, 0.12)
    }
  }
  turned(metal, MAIN, [turn(1.5, 30.7, 1, 0.4), turn(1.2, 31.05, 0.5, 1), turn(0, 31.15, 0, 1)], 24)
}

// ------------------------------------------------- avenue band and lobby
const OUT = 16.6, IN = 11.4, END = 280
const endC = arcXY(MAIN, (OUT + IN) / 2, END, END, 1)[0]
const joinA = Math.asin((-2 - MAIN[1]) / IN) * 180 / Math.PI
const band: XY[] = [
  [7.3, -2], [7.3, 27], [-5.7, 32], ...arcXY(MONITOR, 10.7, 90, 180, 16),
  ...arcXY(MAIN, OUT, 180, END, 32), ...arcXY(endC, (OUT - IN) / 2, END, END + 180, 14).slice(1, -1),
  ...arcXY(MAIN, IN, END, 180 - joinA, 24),
]
band.splice(2, 1) // the arc round the Monitor starts at that corner
{
  const lip = 0.5, steps = 4
  let below = inset(band, lip), z = 3.8
  fill(concrete, below, z, false)
  for (let i = 1; i <= steps; i++) {
    const f = i / steps * Math.PI / 2, ring = inset(band, lip * (1 - Math.sin(f))), z1 = 3.8 + lip * (1 - Math.cos(f))
    shell(concrete, below, ring, z, z1)
    below = ring; z = z1
  }
  shell(concrete, band, band, z, zBand - 0.12)
  parapet(concrete, roof, band, zBand, 0.4, 0.9)
}
{
  // In the band's shade: glazing with pale frames, round columns, the doors.
  const R = OUT - 3, line: XY[] = [[MAIN[0] - R, MONITOR[1]], ...arcXY(MAIN, R, 180, 276, 12), round2(MAIN, 11.8, 276)]
  line.slice(1).forEach((b, i) => {
    const f = new Face(line[i], b), whole: Rect = { s0: 0, s1: f.length, z0: 0, z1: 3.9 }, n = Math.max(1, Math.round(f.length / 1.9))
    const doors: Rect[] = i ? [] : [{ s0: 14, s1: 21.6, z0: 0, z1: 2.7 }]
    f.glass(glass, whole, 0, n, 1, doors)
    for (const d of doors) { f.panel(entrance, d); f.block(concrete, { ...d, z0: 2.62, z1: 2.8 }, 0, 0.14) }
    const sills: [number, number][] = i ? [[0, f.length]] : [[0, 14], [21.6, f.length]]
    for (const [s0, s1] of sills) f.block(concrete, { s0, s1, z0: 0, z1: 0.55 }, 0, 0.12)
    for (let k = 0; k < n; k++) f.block(concrete, { s0: k / n * f.length - 0.06, s1: k / n * f.length + 0.06, z0: 0, z1: 3.9 }, 0, 0.14, { ends: true, top: false, under: false })
  })
  for (const y of [11.5, 5.5, -0.5, -6.5])
    turned(concrete, [-14.6, y], [turn(0.45, 0, 1, 0), turn(0.45, 3.85, 1, 0)], 14)
  for (const a of [252, 268]) turned(concrete, round2(MAIN, OUT - 1.9, a), [turn(0.45, 0, 1, 0), turn(0.45, 3.85, 1, 0)], 14)
  // The white drum that carries the rounded corner to 88th Street.
  turned(concrete, round2(MAIN, 11.2, 222), [turn(3.9, 0, 1, 0), turn(3.9, 3.9, 1, 0)], 32)
  // Round lights let into the underside.
  for (let y = 14; y > -12; y -= 3.2) downlight([-15.4, y])
  for (let a = 188; a < 275; a += 11) downlight(round2(MAIN, OUT - 1.1, a))
}
function round2(c: XY, r: number, deg: number): XY { return arcXY(c, r, deg, deg, 1)[0] }
function downlight(c: XY) { fill(lamp, arcXY(c, 0.22, 0, 360, 10).slice(0, -1), 3.77, false) }
{
  // THE SOLOMON R. GUGGENHEIM MUSEUM, reading north to south and round the bulge.
  const text = 'THE SOLOMON R GUGGENHEIM MUSEUM', o = { height: 0.72, gap: 0.62, space: 1.5, stroke: 0.13, raise: 0.08 }
  const long = measure(text, o.height, o.gap, o.space), bend = 32, start = MAIN[1] + (long - bend * Math.PI / 180 * OUT)
  const straight = start - MAIN[1]
  letters(sign, text, o, (s, z) => s <= straight
    ? [MAIN[0] - OUT, start - s, 4.55 + z]
    : round(OUT, Math.PI + (s - straight) / OUT, 4.55 + z, MAIN),
  (s) => s <= straight ? [-1, 0, 0] : round(1, Math.PI + (s - straight) / OUT, 0, [0, 0]))
}
{
  // Low garden walls along the pavement.
  const low = (line: XY[], h: number) => {
    const back = line.map((p, i): XY => {
      const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], [x, y] = unit(b[1] - a[1], a[0] - b[0])
      return [p[0] - x * 0.35, p[1] - y * 0.35]
    })
    solid(concrete, concrete, [...line, ...back.reverse()], 0, h, 0.06)
  }
  low([[-6, 32.8], [-12.5, 32.4], [-17, 27.6], [-17, 13.5]], 0.85)
  low(arcXY(MAIN, OUT + 0.55, 196, 262, 16), 0.95)
}

// --------------------------------------------------------------- Monitor
const drum = (p: Part, r: number, z0: number, z1: number, segs = 48) => turned(p, MONITOR, [turn(r, z0, 1, 0), turn(r, z1, 1, 0)], segs)
drum(concrete, 8.6, 0, 3.9)
{
  // Ribbon of windows: upright frames, and between them a half-round bar with a stem.
  const r = 9.55, z0 = 8.5, z1 = 11.0, N = 26
  panes(glass, N, 1, z0, () => drum(glass, r, z0, z1, 52), around(MONITOR, N, z0, z1), { round: true })
  for (let i = 0; i < N; i++) {
    const a = i / N * TAU, w = TAU / N, up: V3 = [Math.cos(a + w / 2), Math.sin(a + w / 2), 0]
    if (Math.cos(a) > 0.75) continue // towards the annex
    rod(concrete, round(r, a, z0, MONITOR), round(r, a, z1, MONITOR), [Math.cos(a), Math.sin(a), 0], 0.16, 0.14)
    const cup = (t: number): V3 => round(r, a + w * (0.5 + 0.44 * Math.cos(t)), z1 - 0.05 - 1.05 * Math.sin(t), MONITOR)
    for (let k = 0; k < 7; k++) rod(concrete, cup(k / 7 * Math.PI), cup((k + 1) / 7 * Math.PI), up, 0.1, 0.08)
    rod(concrete, round(r, a + w / 2, z0, MONITOR), cup(Math.PI / 2), up, 0.1, 0.08)
  }
}
{
  // The tray: angular, leaning out, its prow to the corner of 89th Street.
  const top: XY[] = [[7.3, 8.2], [7.3, 32.3], [3.6, 32.75], [-15.3, 30.2], [-17.0, 9.4], [-9, 7.4]]
  const foot = inset(top, 0.75)
  fill(concrete, foot, 11, false)
  shell(concrete, foot, top, 11, 14.2)
  parapet(concrete, roof, top, 14.3, 0.35, 0.8, 0.1)
  // Clerestory, pale soffit, and the dark many-sided edge of the roof.
  const N = 24
  panes(glass, N, 1, 13.5, () => drum(glass, 9.0, 13.5, 15.3, N * 2), around(MONITOR, N, 13.5, 15.3), { round: true })
  for (let i = 0; i < N; i++) {
    const a = i / N * TAU
    rod(concrete, round(9, a, 13.5, MONITOR), round(9, a, 15.3, MONITOR), [Math.cos(a), Math.sin(a), 0], 0.14, 0.12)
  }
  const ring = (r: number) => arcXY(MONITOR, r, 0, 360, N).slice(0, -1)
  rim(concrete, ring(9.9), ring(8.9), 15.2, false)
  for (const f of [0]) shellFlat(charcoal, ring(9.9), ring(10.75), 15.2 + f, 16.25)
  rim(charcoal, ring(10.75), ring(10.3), 16.25)
  shell(charcoal, ring(10.3), ring(10.3), 15.95, 16.25, true)
  fill(roof, ring(10.3), 15.95)
  // Fan-shaped ribs pressed into that edge, one pair a side.
  for (let i = 0; i < N; i++) {
    const a0 = i / N * TAU, a1 = (i + 1) / N * TAU, m = (a0 + a1) / 2, up: V3 = [Math.cos(m), Math.sin(m), -0.7]
    const at = (t: number, h: number): V3 => {
      const lo = [round(9.9, a0, 15.2, MONITOR), round(9.9, a1, 15.2, MONITOR)], hi = [round(10.75, a0, 16.25, MONITOR), round(10.75, a1, 16.25, MONITOR)]
      return [0, 1, 2].map((k) => (lo[0][k] + (lo[1][k] - lo[0][k]) * t) * (1 - h) + (hi[0][k] + (hi[1][k] - hi[0][k]) * t) * h) as V3
    }
    for (const [t0, t1] of [[0.5, 0.06], [0.5, 0.94]]) {
      const c = (k: number) => at(t0 + (t1 - t0) * Math.sin(k / 4 * Math.PI / 2), 0.08 + 0.84 * (1 - Math.cos(k / 4 * Math.PI / 2)))
      for (let k = 0; k < 4; k++) rod(roof, c(k), c(k + 1), up, 0.09, 0.05)
    }
  }
}
function shellFlat(p: Part, lo: XY[], hi: XY[], z0: number, z1: number) {
  lo.forEach((_, i) => { const j = (i + 1) % lo.length; p.quad([...lo[i], z0], [...lo[j], z0], [...hi[j], z1], [...hi[i], z1]) })
}

// ------------------------------------------------- rear wing, stair tower
{
  const wing = rect(6.5, -28.1, 21.9, 3.8)
  shell(concrete, wing, wing, 0, 7.28)
  parapet(concrete, roof, wing, 7.4, 0.4, 0.7)
  for (let i = 0; i < 4; i++) solid(concrete, sky, rect(16, -25 + i * 6, 20, -21.5 + i * 6), 6.7, 7.35, 0.15)
  const tower: XY[] = [[2.6, -1.8], [8.8, -1.8], [8.8, 4.2], [5.2, 4.2], [2.6, 1.6]]
  shell(concrete, tower, tower, 8.5, 32.48)
  parapet(concrete, roof, tower, 32.6, 0.35, 0.8)
}

// ----------------------------------------------------------------- annex
{
  const TOP = 41.6, ring = rect(7.3, 3.8, 21.9, 32.9), [south, east, north, west] = faces(ring)
  const slot = (s0: number, s1: number, z: number, h: number): Rect => ({ s0, s1, z0: z, z1: z + h })
  const openings: [Face, Rect[], (f: Face, r: Rect, i: number) => void][] = [
    // Fifth Avenue: four slots above the Monitor, short posts standing in them.
    [west, [24.4, 27.7, 31.0, 34.3].map((z) => slot(16.6, 24.2, z, 0.95)), (f, r) => {
      f.opening(limestone, glass, r, 0.7, 3)
      f.uprights(concrete, r, 9, 0.2, -0.7, -0.45)
      for (const s of [r.s0 + 1.5, r.s1 - 1.5]) f.block(limestone, { ...r, s0: s - 0.4, s1: s + 0.4 }, -0.7, -0.15)
    }],
    // 89th Street: one tall window by the corner behind a square grid; the garage and its lamps below.
    [north, [{ s0: 9.7, s1: 12.7, z0: 20.4, z1: 36.6 }, { s0: 6.6, s1: 12.4, z0: 0, z1: 3.9 }], (f, r, i) => {
      f.opening(limestone, i ? charcoal : glass, r, i ? 1.6 : 0.6, 1, i ? 1 : 4)
      if (i) for (const s of [7.7, 9.5, 11.3]) turned(lamp, [f.at(s, 0, -1.3)[0], f.at(s, 0, -1.3)[1]], [turn(0, 3.0, 0, -1), turn(0.22, 3.2, 1, 0), turn(0, 3.4, 0, 1)], 8)
      else { f.uprights(metal, r, 4, 0.16, -0.6, -0.4); f.levels(metal, r, 18, 0.16, -0.6, -0.4) }
    }],
    // Towards the rotunda's roof and the neighbours.
    [south, [30.4, 35.2].map((z) => slot(1.8, 12.6, z, 1.7)), (f, r) => { f.opening(limestone, glass, r, 0.6, 4); f.uprights(concrete, r, 8, 0.16, -0.6, -0.4) }],
    [east, [12.5, 17.5, 22.5, 27.5, 32.5].map((z) => slot(4, 25, z, 1.7)), (f, r) => { f.opening(limestone, glass, r, 0.6, 7); f.uprights(concrete, r, 14, 0.16, -0.6, -0.4) }],
  ]
  const STEP = 2.45, NARROW = 0.38
  for (const [f, holes, dress] of openings) {
    f.wall(limestone, { s0: 0, s1: f.length, z0: 0, z1: TOP - 0.12 }, holes)
    holes.forEach((h, i) => dress(f, h, i))
    // The plaid: a narrow course and a narrow column between wide panels.
    const n = Math.round(f.length / STEP), step = f.length / n
    for (let i = 0; i < n; i++) f.strip(courses, { s0: (i + 0.5) * step - NARROW / 2, s1: (i + 0.5) * step + NARROW / 2, z0: 0, z1: TOP - 0.3 }, holes)
    for (let z = 1.6; z < TOP - 1; z += STEP) f.strip(courses, { s0: 0, s1: f.length, z0: z, z1: z + NARROW }, holes)
  }
  parapet(limestone, roof, ring, TOP, 0.45, 1.1)
  solid(limestone, roof, rect(9.2, 22, 15.4, 30.6), TOP - 1.1, TOP - 0.05, 0.08)
  solid(metal, metal, rect(16.6, 8, 20, 13), TOP - 1.1, TOP - 0.1, 0.1)
  solid(metal, metal, rect(16.6, 15, 20, 20), TOP - 1.1, TOP - 0.1, 0.1)
  solid(concrete, sky, rect(9.6, 7, 14.4, 18), TOP - 1.1, TOP - 0.5, 0.25)
}

await writeCloser('guggenheim-museum', 'Solomon R. Guggenheim Museum', [
  { part: concrete, material: { name: 'off-white concrete', color: 0xe3e0d6, roughness: 0.8 } },
  { part: limestone, material: { name: 'buff limestone', color: 0xcec6b2 } },
  { part: courses, material: { name: 'limestone narrow panels', color: 0xc4bba6 } },
  { part: charcoal, material: { name: 'charcoal reveals', color: 0x3d3e3a } },
  { part: glass, material: { name: 'window', color: 0x5b6a75, roughness: 0.4 } },
  { part: sky, material: { name: 'glass', color: 0xa9bcc6, roughness: 0.4 } },
  { part: entrance, material: { name: 'entrance', color: 0x55626b, roughness: 0.4 } },
  { part: metal, material: { name: 'light grey metal', color: 0xb4b9ba, roughness: 0.55 } },
  { part: roof, material: { name: 'roofs', color: 0x9a9893 } },
  { part: sign, material: { name: 'grey letters', color: 0x6d6e6c, roughness: 0.5 } },
  { part: lamp, material: { name: 'lamp', color: 0xe8e2cf } },
], { bearing: 29, elevation: 0 })
