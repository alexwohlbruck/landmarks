/**
 * Durham Station Transportation Center, 515 West Pettigrew Street, Durham,
 * North Carolina: the glass hall of the city's bus station, opened 2009.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-durham-station.ts
 *
 * WHICH STATION: this is the bus station (GoDurham, GoTriangle, intercity
 * coaches), OSM way/99028585, whose walls read DURHAM STATION. Durham's
 * Amtrak station is another building, in a tobacco warehouse across the
 * tracks at 601 West Main Street.
 *
 * NOT MODELLED: the canopies over the bus bays (OSM relation/1999780), which
 * are structures of their own. They are being replaced: the renovation begun
 * in December 2024 opened its first new platform on 19 December 2026
 * (godurhamtransit.org/durham-station-renovations), and no open photo shows
 * the new ones. The old entrance canopy carried DURHAM STATION
 * TRANSPORTATION CENTER; it is left out with them.
 *
 * Writes the low model and, from the same massing, the detail model.
 * x is east and y north of the anchor, bearing 0. z = 0 is the bus concourse
 * at the foot of the glass hall; the plaza behind, on the west, is 4.4 higher
 * and enters the upper floor.
 *
 * SIGNS, beyond STYLE.md "Famous signs" at the owner's request (December
 * 2026): DURHAM STATION on the plaza wall, on its two bars, and again on the
 * concourse wall, both traced from photos. The concourse one is in the
 * detail model only.
 *
 * HEIGHTS (no lidar covers Durham; no published height found). Camera fit:
 *   three photos solved together on the roof corners of the OSM outline and
 *   the aerials, a fourth (2011) added on known sizes. The upper roof is one
 *   plane: 12.85 at the south-east tip, 12.1 at the east corner, 9.7 at the
 *   north end (+/- 0.5); the plane through those three gives 10.6 and 11.2 at
 *   the two west corners, where the other readings are 10.5 and 11.3. Lower
 *   roof 7.7 to 9.7 (+/- 0.5), underside of the hall's glass 3.6 (+/- 0.2),
 *   plaza 4.4 (+/- 0.3). Check: a person on the balcony measures 1.6 m and
 *   the glass rows 0.95 m each.
 * PLAN: OSM outline and NC OneMap orthophotos (2016-19 to latest), +/- 0.5 m.
 * GROUND: the map's terrain here is older than the station (2001 survey) and
 *   shows no cut for the concourse, so the south side stands partly in it.
 *   The model keeps the real levels; elevation 0.
 * ESTIMATED: the set-back of the ground-floor glass (2.2 m), column spacing on
 *   the north curve, window panes' width (1.85 m).
 * DOUBTS: no open photo shows the north curve square on, nor its west third,
 *   which has louvres on the outside; it is drawn with the same grid as the
 *   part that is seen. The service yard on the south-west is left out.
 *
 * PHOTOS (evidence):
 *   2011-05-30 Durham Station.jpg, Ildar Sagdejev (Specious), CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2011-05-30_Durham_Station.jpg
 *   Downtown Durham Station.jpg, James Willamor, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Downtown_Durham_Station.jpg
 *   "Durham" (12841733994), James Willamor, CC BY-SA 2.0, https://www.flickr.com/photos/bz3rk/12841733994/
 *   "Durham Station Transportation Center" (51284213670), City of Durham, CC BY 2.0, https://www.flickr.com/photos/durham-nc/51284213670/
 *   NC OneMap orthoimagery, free and unrestricted use.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import type { Pt } from './lettering'
import { tube } from './bridge-kit'
import { box, letters, line } from './dur-11foot8-bridge'

type Z = (x: number, y: number) => number
const PLAZA = 4.4, HALL = 3.6
const upper: Z = (x, y) => 12.85 + 0.0301 * (x - 16.5) - 0.0961 * (y + 8.3)
const lower: Z = (x, y) => 7.71 - 0.034 * (x - 13.7) + 0.087 * (y + 11.7)

/** North edge of the upper roof, west to east, from the aerial. */
const CURVE: Pt[] = [[-12.2, 15.5], [-8.6, 15.6], [-5, 15.2], [-1.5, 14.4], [2, 13.1], [5.5, 11.4], [9, 9.4], [13, 7.1], [17.6, 4.35], [22.6, 1.4]]
const TIP: Pt = [16.5, -8.3], G0: Pt = [16.1, -5.6], G1: Pt = [21.2, 1.9], BEND: Pt = [4.6, -1]
/** The glass under it, a hand's breadth in. */
const GLASS: Pt[] = [...CURVE.slice(1, -1).map(([x, y], i) => { const k = i / 7; return [x - 0.1 - 0.1 * k, y - 0.35] as Pt }), G1]

function build(fine: boolean) {
  const wall = new Part(), roof = new Part(), glass = new Part(), frame = new Part(), pale = new Part(), door = new Part()

  /** A wall from a to b, seen from its right-hand side (walk a to b with the outside on the right). */
  const sheet = (p: Part, a: Pt, b: Pt, z0: number | Z, z1: number | Z, off = 0) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: Pt = [((b[1] - a[1]) / l) * off, (-(b[0] - a[0]) / l) * off]
    const h = (z: number | Z, q: Pt) => typeof z === 'number' ? z : z(...q)
    p.quad([a[0] + n[0], a[1] + n[1], h(z0, a)], [b[0] + n[0], b[1] + n[1], h(z0, b)], [b[0] + n[0], b[1] + n[1], h(z1, b)], [a[0] + n[0], a[1] + n[1], h(z1, a)])
  }
  const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  /** Glass with frame lines: posts at `at` (metres from a), rails at heights `rows`. */
  const curtain = (a: Pt, b: Pt, z0: number, z1: number | Z, at: number[], rows: number[], w = 0.13, off = 0.04) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    sheet(glass, a, b, z0, z1)
    for (const s of at) sheet(frame, mix(a, b, Math.max(0, s - w / 2) / l), mix(a, b, Math.min(l, s + w / 2) / l), z0, z1, off)
    for (const z of rows) {
      // Stop a rail where a sloping head comes down to it.
      const top = (t: number) => typeof z1 === 'number' ? z1 : z1(...mix(a, b, t))
      let t0 = 0, t1 = 1
      while (t0 < 1 && top(t0) < z + w) t0 += 0.05
      while (t1 > 0 && top(t1) < z + w) t1 -= 0.05
      if (t1 > t0) sheet(frame, mix(a, b, t0), mix(a, b, t1), z - w / 2, z + w / 2, off + 0.01)
    }
  }
  const every = (l: number, n: number) => Array.from({ length: n + 1 }, (_, i) => (l * i) / n)

  /** A roof slab over a plan outline (counter-clockwise), its edge `t` deep at each corner. */
  const slab = (plan: [number, number, number][], z: Z) => {
    const top = plan.map(([x, y]) => [x, y, z(x, y)] as V3), bot = plan.map(([x, y, t]) => [x, y, z(x, y) - t] as V3)
    for (const [i, j, k] of ears(plan.map(([x, y]) => [x, y] as Pt))) { roof.tri(top[i], top[j], top[k]); roof.tri(bot[i], bot[k], bot[j]) }
    for (let i = 0; i < plan.length; i++) { const j = (i + 1) % plan.length; pale.quad(bot[i], bot[j], top[j], top[i]) }
  }

  const curve = fine ? CURVE : CURVE.filter((_, i) => i % 2 === 1 || i === 0), gl = fine ? GLASS : GLASS.filter((_, i) => i % 2 === 0)
  // Upper roof: the curve deep-edged, a thin prow at the south-east tip.
  slab([...curve.map(([x, y]) => [x, y, 0.95] as [number, number, number]).reverse(), [-19.9, 3.4, 0.45], [-19.5, -2, 0.42], [3.2, -2, 0.36], [6.2, -2.7, 0.34], [...TIP, 0.33]], upper)
  // Lower roof.
  slab([[-19.5, -12.2, 0.38], [13.8, -12.1, 0.38], [16.3, -6.0, 0.38], [...BEND, 0.38], [-19.5, -1, 0.38]], lower)
  const under: Z = (x, y) => upper(x, y) - 0.3, low: Z = (x, y) => lower(x, y) - 0.36

  // The glass hall: east front and north curve, hung over a set-back ground floor.
  const soffit: Z = (x, y) => upper(x, y) - 0.5
  const L = Math.hypot(G1[0] - G0[0], G1[1] - G0[1]), rows = Array.from({ length: 8 }, (_, i) => 4.83 + i * 0.95)
  curtain(G0, G1, HALL, soffit, fine ? [0.09, 2.45, 4.95, 7.05, 8.85, L - 0.07] : [0.12, 2.45, 4.95, 7.05, L - 0.1], fine ? [HALL + 0.1, ...rows] : [HALL + 0.12, rows[1], rows[3], rows[5], rows[7]], fine ? 0.11 : 0.17)
  for (let i = gl.length - 1; i > 0; i--) {
    const l = Math.hypot(gl[i][0] - gl[i - 1][0], gl[i][1] - gl[i - 1][1])
    curtain(gl[i], gl[i - 1], HALL, soffit, fine ? [l / 2, l - 0.06] : [l - 0.09], fine ? [HALL + 0.1, ...rows] : [HALL + 0.12, rows[1], rows[3], rows[5], rows[7]], fine ? 0.11 : 0.17)
  }
  // The hall's south flank, standing over the lower roof.
  curtain(BEND, G0, 7.6, under, fine ? every(Math.hypot(G0[0] - BEND[0], G0[1] - BEND[1]), 6) : [12.3], fine ? [9.85] : [], 0.12)
  curtain([-14.6, -1], BEND, 8.6, under, fine ? every(19.2, 11) : every(19.2, 4), fine ? [10.15] : [], fine ? 0.1 : 0.16)
  sheet(wall, [-18.6, -1], [-14.6, -1], 8.6, under)

  // Masonry: the plaza wall with its long window and the sign, the west end, the balcony wall.
  const A: Pt = [-11.5, 12.9], B: Pt = [-18.6, 1.7], P0: Pt = GLASS[0]
  // The open louvred end of the north screen, and the leaning pipe that drains the eave.
  curtain(P0, A, HALL, soffit, fine ? [0.06] : [], fine ? Array.from({ length: 11 }, (_, i) => 4.05 + i * 0.48) : [], 0.12)
  if (fine) tube(pale, [[-12.1, 15.25, 8.95], [-11.75, 14.6, 5.9], [-11.7, 14.5, 0]], 0.11, 6)
  sheet(wall, A, B, 0, under)
  sheet(wall, B, [-18.6, -1], 0, under)
  sheet(wall, [-18.6, -1], [-15, -1], 0, low)
  sheet(wall, [-15, -1], [-15, -10], 0, low)
  sheet(wall, [-15, -10], [1.2, -10], 0, low)
  const AB = Math.hypot(B[0] - A[0], B[1] - A[1])
  const along = (t: number, z: number, w: number): V3 => { const k = (t - 1.07) / AB, n: Pt = [(B[1] - A[1]) / AB, -(B[0] - A[0]) / AB]; return [A[0] + (B[0] - A[0]) * k + n[0] * w, A[1] + (B[1] - A[1]) * k + n[1] * w, z] }
  const pane = (p: Part, t0: number, t1: number, z0: number, z1: number, w: number) => p.quad(along(t0, z0, w), along(t1, z0, w), along(t1, z1, w), along(t0, z1, w))
  pane(glass, 1.95, 13.1, 5.14, 6.89, 0.05)
  const bar = fine ? 0.05 : 0.08
  for (const z of fine ? [5.14, 5.56, 6.55, 6.89] : [5.14, 6.89]) pane(frame, 1.9, 13.15, z - bar, z + bar, 0.1)
  for (let i = 0; i <= 6; i++) pane(frame, 1.98 + i * 1.845 - bar, 1.98 + i * 1.845 + bar, 5.14, 6.89, 0.09)
  // DURHAM STATION in condensed capitals, each word on a bar with two round feet.
  for (const [text, t0, t1] of [['DURHAM', 7.78, 9.72], ['STATION', 10.12, 12.28]] as const) {
    const cap = fine ? 0.4 : 0.46, l = line(text, 0.38, 0, fine ? 4 : 2), s = (t1 - t0) / l.w
    letters(pale, l.paths, fine ? 0.15 : 0.19, 1, (u, v, w) => along(t0 + u * s, 7.62 + v * cap, 0.02 + w * 0.06), !fine)
    pane(pale, t0 - 0.05, t1 + 0.12, 7.42, 7.51, 0.14)
    if (!fine) continue
    const q = (t: number, z: number, w: number) => along(t, z, w)
    pale.quad(q(t0 - 0.05, 7.51, 0.14), q(t1 + 0.12, 7.51, 0.14), q(t1 + 0.12, 7.51, 0), q(t0 - 0.05, 7.51, 0))
    pale.quad(q(t0 - 0.05, 7.42, 0), q(t1 + 0.12, 7.42, 0), q(t1 + 0.12, 7.42, 0.14), q(t0 - 0.05, 7.42, 0.14))
    for (const t of [t0 + 0.2, t1 - 0.1]) for (let k = 1; k < 7; k++) {
      const c = (i: number) => along(t + 0.07 * Math.cos((i * Math.PI) / 4), 7.39 + 0.07 * Math.sin((i * Math.PI) / 4), 0.1)
      pale.tri(c(0), c(k), c(k + 1))
    }
  }

  // The concourse front: glass on both floors under the lower roof, turning in to meet the hall.
  const S0: Pt = [1.2, -10], S1: Pt = [12.25, -10], turn = Math.hypot(G0[0] - S1[0], G0[1] - S1[1])
  const r2 = fine ? [0.9, 1.9, 2.9, 3.9, 4.85, 5.85, 6.85] : [2.9, 4.85]
  curtain(S0, S1, 0, low, fine ? every(11.05, 6) : [0.1, 3.7, 7.4, 10.95], r2, fine ? 0.1 : 0.16)
  curtain(S1, G0, 0, low, fine ? every(turn, 3) : [turn / 2], r2, fine ? 0.1 : 0.16)
  // Set-back ground floor under the hall, its soffit and its columns.
  const inner: Pt[] = [G0, [15.0, -4.3], [18.1, 1.2], [13.2, 4.35], [6.6, 8.1], [0, 11.3], [-8.7, 12.6], A]
  const outer: Pt[] = [G0, G1, ...[...gl].reverse().slice(1), A]
  for (const [i, j, k] of ears(outer)) { const v = (q: number): V3 => [...outer[q], HALL]; pale.tri(v(i), v(k), v(j)) }
  for (let i = 1; i < inner.length - 1; i++) {
    const l = Math.hypot(inner[i + 1][0] - inner[i][0], inner[i + 1][1] - inner[i][1])
    if (i < 6) curtain(inner[i], inner[i + 1], 0, HALL, every(l, fine ? Math.round(l / 1.9) : 2), fine ? [0.95, 2.4] : [], fine ? 0.09 : 0.14)
    else sheet(wall, inner[i], inner[i + 1], 0, HALL)
  }
  sheet(glass, inner[0], inner[1], 0, HALL)
  const c: Pt[] = [[20.45, 1.5], [16.6, 4.25], [11.2, 7.4], [5.6, 10.45], [-0.6, 13.15], [-7, 14.45]]
  for (const [x, y] of c) box(pale, x - 0.27, x + 0.27, y - 0.27, y + 0.27, 0, HALL, { top: false, bottom: false })
  // Main doors, in the set-back glass by the entrance walk.
  const d0 = mix(inner[1], inner[2], 0.12), d1 = mix(inner[1], inner[2], 0.45)
  sheet(door, d0, d1, 0, 2.4, 0.07)

  // Balcony along the south front, reached from the plaza.
  box(pale, -15.9, 1.4, -12.5, -10, PLAZA - 0.35, PLAZA, { n: false })
  box(wall, -19, 1.2, -11.6, -10, 0, PLAZA - 0.35, { top: false, bottom: false, n: false })
  box(wall, -19, -15.9, -11.6, -10, PLAZA - 0.35, PLAZA, { bottom: false, n: false, e: false })
  // The plaza's corner under the eave, between the two walls.
  box(wall, -19, -15, -10, -1, 0, PLAZA, { bottom: false, s: false, e: false })
  sheet(frame, [-1.9, -10], [-0.7, -10], PLAZA, PLAZA + 2.2, 0.05)
  // White posts carry the eave.
  for (const x of fine ? [-13.2, -8.2, 0.6] : [-13.2, -8.2]) box(pale, x - 0.08, x + 0.08, -10.25, -10.09, PLAZA, lower(x, -10) - 0.36, { top: false, bottom: false, n: false })
  if (fine) {
    const y = -12.4, top = PLAZA + 1.07
    for (let x = -15.8; x < 1.5; x += 1.9) box(pale, x - 0.04, x + 0.04, y - 0.04, y + 0.04, PLAZA, top, { top: false, bottom: false })
    for (const z of [0.3, 0.55, 0.8, 1.05]) box(pale, -15.84, 1.34, y - 0.03, y + 0.03, PLAZA + z - 0.03, PLAZA + z + 0.03, { bottom: z > 1 })
    box(pale, 1.28, 1.34, y, -10, top - 0.05, top, { n: false, s: false })
    // The concourse wall's own sign.
    const l = line('DURHAM STATION', 0.3, 0.75, 3), s = 4.6 / l.w
    letters(pale, l.paths, 0.16, 1, (u, v, w) => [-15.6 + u * s, -11.62 - w * 0.05, 2.55 + v * 0.42], true)
    // Rafters under the upper roof's south eave, and the plant on the lower roof.
    for (const x of [-14.6, -9.8, -5, -0.2]) {
      const z = upper(x, -1) - 0.34
      pale.quad([x + 0.08, -1, z], [x + 0.08, -1.9, z + 0.06], [x + 0.08, -1.9, z + 0.02], [x + 0.08, -1, z - 0.42])
      pale.quad([x - 0.08, -1.9, z + 0.06], [x - 0.08, -1, z], [x - 0.08, -1, z - 0.42], [x - 0.08, -1.9, z + 0.02])
      pale.quad([x + 0.08, -1, z - 0.42], [x + 0.08, -1.9, z + 0.02], [x - 0.08, -1.9, z + 0.02], [x - 0.08, -1, z - 0.42])
    }
    box(pale, -14.3, -13.5, -6.1, -5.3, lower(-14, -6) - 0.1, lower(-14, -6) + 0.95, { bottom: false })
  }

  return [
    { part: wall, material: finish('dark-block', 0x70675f) },
    { part: roof, material: finish('metal-roof', 0xc3c9cd) },
    { part: glass, material: { ...PALETTE.window, color: 0x6f94a6 } },
    { part: frame, material: finish('frame', 0xdde1df) },
    { part: pale, material: finish('painted-steel', 0xe3e2da) },
    { part: door, material: PALETTE.entrance },
  ]
}

/** Ear-clipping triangulation of a simple outline, counter-clockwise. */
function ears(p: Pt[]): [number, number, number][] {
  const area = (a: Pt, b: Pt, c: Pt) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const left = p.map((_, i) => i), out: [number, number, number][] = []
  while (left.length > 2) {
    const n = left.length
    const i = left.findIndex((_, k) => {
      const [a, b, c] = [left[(k + n - 1) % n], left[k], left[(k + 1) % n]].map(q => p[q])
      if (area(a, b, c) <= 1e-9) return false
      return !left.some(q => p[q] !== a && p[q] !== b && p[q] !== c && area(a, b, p[q]) >= 0 && area(b, c, p[q]) >= 0 && area(c, a, p[q]) >= 0)
    })
    if (i < 0) throw new Error('outline is not simple')
    out.push([left[(i + n - 1) % n], left[i], left[(i + 1) % n]])
    left.splice(i, 1)
  }
  return out
}

if (import.meta.main) {
  for (const fine of [false, true]) {
    const parts = build(fine), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Durham Station Transportation Center', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres, origin at ground', bearing: 0 })
    const file = `dur-durham-station${fine ? '.detail' : ''}.glb`
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(`${file}: ${triangles} triangles, ${glb.length} bytes; ${parts.map(p => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
  }
}
