/**
 * Lucky Strike Building (Cigarette Factory), 310 Blackwell Street, American
 * Tobacco Campus, Durham, North Carolina. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-lucky-strike-building.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 *
 * Frame: x to 123.7 degrees (towards Blackwell Street), y to 33.7 degrees, z up;
 * placement bearing 33.7. Plan numbers count from 35.9945, -78.9035, and
 * heights from G0 = 108.11 m, the zero of the terrain grid read for the fit.
 * z = 0 in the model is BASE, the lowest ground, at the south-west corner.
 *
 * IDENTITY: OSM way/32347921 "Lucky Strike Building", item C6 of the National
 *   Register nomination DH1872 (https://files.nc.gov/ncdcr/nr/DH1872.pdf): four
 *   storeys, eight bays of 1901-02 and three added at the south end between
 *   1913 and 1937, blind end bays on the north, stepped and corbelled parapets.
 *   The old south end wall still crosses the roof between the two parts.
 * PLAN: the OSM outline is a slight trapezoid. NC OneMap orthophotos of three
 *   periods show a rectangle 18.2 m wide, so the model is one, on the
 *   outline's west and north sides (+/- 0.7 m).
 * HEIGHTS: no lidar covers Durham and no height is published. They come from a
 *   camera fit of photo 1 to the outline's corners and the terrain, which falls
 *   within 3 pixels: eaves 23.3 above G0 (16.6 above the pavement at the north-
 *   east corner), parapet 24.8 to 26.35, +/- 0.4 m; storeys an even 4.35 m.
 *   Photo 2, fitted apart, gives the same spacing of the south front's windows
 *   and parapet steps, but is 1.2 m lower throughout; photo 1 is the nearer
 *   and closer fit, so its level is used. Hoist tower 28.3, from photo 2 with
 *   that shift, +/- 0.7 m.
 * SIGNS: none. No photo shows a name or painted sign on this building. The
 *   AMERICAN TOBACCO letters beside it (photo 5) stand on a free-standing gate
 *   over the campus drive, and are left out with it.
 *
 * PHOTOS:
 *  1 https://www.flickr.com/photos/warrenlemay/49161427391 Warren LeMay, CC0 (east and north fronts, 2019)
 *  2 https://commons.wikimedia.org/wiki/File:SKYL023_Lucky_Strike_ATC_Skyline_DiscoverDurham.jpg Discover Durham, CC BY 4.0 (south and west fronts, upper storeys)
 *  3 https://commons.wikimedia.org/wiki/File:SKYL024_Old_Bull_Building_ATC_DiscoverDurham.jpg Discover Durham, CC BY 4.0 (north parapet)
 *  4 https://commons.wikimedia.org/wiki/File:American_Tobacco_Campus_at_Sunset.jpg DiscoA340, CC BY-SA 4.0 (east and north fronts)
 *  5 https://commons.wikimedia.org/wiki/File:American_Tobacco_Campus_Entrance_on_Blackwell_Street.jpg DiscoA340, CC BY-SA 4.0 (north front)
 *  Aerials: NC OneMap, https://services.nconemap.gov, "free and unrestricted use".
 *
 * ESTIMATED: the height of the courtyard canopy, which only the aerials show;
 *   the roof frame's height, 28 +/- 0.7; the two fire balconies' exact bay; the
 *   south front's lower storeys, which other buildings hide.
 * LEFT OUT: the west front's ground floor, which no photo shows; the enclosed
 *   passage from the south wall to the Reed Warehouse, which belongs to both.
 */
import { Kit, Wall, ledge, type XY } from './dur-hill-building'
import { finish, PALETTE } from './palette'
import type { V3 } from './mesh'

/** The lowest ground, at the south-west corner, above the terrain grid's zero. */
const BASE = 4.1
const X0 = 9.4, X1 = 27.6, S = -96.1, N = -32, FIRE = -76.5, MID = (X0 + X1) / 2
const ANCHOR: XY = [MID, (S + N) / 2]
const EAVE = 23.3, RIDGE = 24.2
/** Tops of the window rows, and the corbelled courses between them. */
const ROWS = [22.5, 18.15, 13.85, 9.5], COURSES = [18.95, 14.5, 10.1], WH = 2.7
/** The end walls' stepped parapets: five equal bays. */
const STEPS = [24.8, 25.6, 26.35, 25.6, 24.8]
const z = (v: number) => v - BASE

function build(fine: boolean) {
  const k = new Kit({
    brick: finish('red-brick', 0xc6866d),
    coping: finish('oxide-red', 0x9c5a4c),
    window: PALETTE.window,
    stone: finish('pale-stone', 0xd9d2c5),
    roof: finish('white-roof', 0xeceae4),
    steel: finish('grey-steel', 0x98a1a6),
  }, 'brick', fine)
  const { window, roof } = k.parts

  /** A segment-headed window with its stone sill. */
  const win = (w: Wall, s: number, top: number, hw = 0.55, h = WH) => {
    const t = z(top), b = t - h, n = fine ? 4 : 0, rise = 0.26
    const p: XY[] = [[s - hw, b], [s + hw, b]]
    if (n) for (let i = 0; i <= n; i++) { const u = 1 - (2 * i) / n; p.push([s + hw * u, t - rise * u * u]) } else p.push([s + hw, t], [s - hw, t])
    for (let i = 1; i < p.length - 1; i++) window.tri(w.p(...p[0], 0.05), w.p(...p[i], 0.05), w.p(...p[i + 1], 0.05))
    if (!fine) return
    w.block('stone', s - hw - 0.12, s + hw + 0.12, b - 0.2, b, 0, 0.12)
    for (const v of [0.36, 0.7]) w.rect('steel', s - hw, s + hw, b + h * v, b + h * v + 0.07, 0.07)
  }
  const pilaster = (w: Wall, s: number, top: number, foot = BASE, hw = 0.3) => {
    const d = fine ? 0.14 : 0.2
    w.rect('brick', s - hw, s + hw, z(foot), z(top), d)
    w.cross('brick', s - hw, z(foot), z(top), 0, d, false); w.cross('brick', s + hw, z(foot), z(top), 0, d, true)
  }

  const east = k.wall([X1, S], [X1, N]), north = k.wall([X1, N], [X0, N]), west = k.wall([X0, N], [X0, S]), south = k.wall([X0, S], [X1, S])
  const run = [south, east, north, west]
  for (const w of run) w.rect('brick', 0, w.L, 0, z(EAVE))
  // Corbelled brick: the storey courses, and the cornice under the eaves.
  if (fine) for (const c of COURSES) run.forEach((_, i) => ledge(k, [run[(i + 3) % 4], run[i], run[(i + 1) % 4]], 1, [[0.14, z(c)], [0.24, z(c) + 0.12], [0.24, z(c) + 0.3], [0, z(c) + 0.36]]))
  for (const w of [east, west]) {
    if (fine) ledge(k, [w], 0, [[0, z(22.72)], [0.12, z(22.75)], [0.12, z(22.95)], [0.24, z(22.98)], [0.24, z(EAVE)]])
    // The gutter, a dark red line along the eaves.
    w.block('coping', 0, w.L, z(EAVE), z(EAVE) + 0.25, -0.3, 0.42, true)
  }

  // ---- The long fronts: bays of two windows between pilasters
  const bays = (FIRE - (N - 4.1)) / 7, sBay = (S - FIRE) / 3
  const lines = [N - 4.1, ...Array.from({ length: 7 }, (_, i) => N - 4.1 + bays * (i + 1)), FIRE + sBay, FIRE + 2 * sBay]
  const pairs = [...lines.slice(0, 7).map((y) => y + bays / 2), ...[0.5, 1.5, 2.5].map((i) => FIRE + sBay * i)]
  const eastWins = [-33.0, -34.75, ...pairs.flatMap((y) => [y + 1.5, y - 1.5])]
  const westWins = [-33.0, -34.75, ...pairs.slice(0, 7).flatMap((y) => [y + 1.5, y - 1.5]), -80.2, -84.6, -87.9, -91.7, -94.9]
  for (const [w, ys] of [[east, eastWins], [west, westWins]] as const) {
    const at = (y: number) => (w === east ? y - S : N - y)
    for (const y of ys) for (const r of ROWS) {
      const ground = r === ROWS[3]
      if (ground && (w === west || y > -39)) continue
      win(w, at(y), r, y > -35 ? 0.42 : 0.55)
    }
    for (const y of lines) pilaster(w, at(y), 22.75)
    // Downspouts beside every other pilaster.
    if (fine) for (const y of lines.filter((_, i) => i % 2 === 0)) w.block('coping', at(y) + 0.38, at(y) + 0.52, z(6.5), z(EAVE), 0, 0.2)
  }
  // The street door by the corner, and the shop window next to it.
  const e = (y: number) => y - S
  east.rect('window', e(-35.3), e(-34.2), z(6.6), z(9.4), 0.05); win(east, e(-33.0), ROWS[3], 0.42)
  east.rect('window', e(-39.1), e(-36.6), z(6.9), z(9.35), 0.05)
  if (fine) {
    east.rect('stone', e(-35.35), e(-34.15), z(8.55), z(8.65), 0.08); east.rect('stone', e(-34.79), e(-34.71), z(6.6), z(8.55), 0.08)
    for (const y of [-37.4, -38.3]) east.rect('stone', e(y) - 0.04, e(y) + 0.04, z(6.9), z(9.35), 0.08)
    east.rect('stone', e(-39.1), e(-36.6), z(8.35), z(8.43), 0.08)
  }

  // ---- The end walls: five bays, blind on the north; stepped parapets
  const bay = (X1 - X0) / 5
  for (const w of [north, south]) {
    for (let i = 1; i < 5; i++) pilaster(w, i * bay, 22.75)
    if (fine) {
      ledge(k, [w], 0, [[0, z(22.72)], [0.12, z(22.75)], [0.12, z(22.95)], [0.24, z(22.98)], [0.24, z(EAVE)], [0, z(EAVE) + 0.1]])
      for (const s of [0, w.L]) w.cross('brick', s, z(22.75), z(EAVE), 0, 0.24, s > 0)
    }
  }
  // Putlog holes on the blind wall.
  if (fine) for (let i = 0; i < 6; i++) { const s = Math.min(north.L - 0.6, Math.max(0.6, i * bay)); north.rect('coping', s - 0.16, s + 0.16, z(22.25), z(22.55), 0.16) }
  for (let i = 0; i < 5; i++) for (const r of ROWS.slice(0, fine ? 4 : 3)) win(south, (i + 0.5) * bay, r, 0.6)
  /** A stepped wall across the roof, outer face at y, t thick towards the inside. */
  const stepped = (y: number, t: number, foot: number) => {
    const [y0, y1] = [Math.min(y, y + t), Math.max(y, y + t)]
    const s = new Wall(k, [X0, y0], [X1, y0]), n = new Wall(k, [X1, y1], [X0, y1])
    STEPS.forEach((h, i) => {
      s.rect('brick', i * bay, (i + 1) * bay, z(foot), z(h) - 0.2); n.rect('brick', i * bay, (i + 1) * bay, z(foot), z(h) - 0.2)
      const lo = Math.max(foot, i ? Math.min(h, STEPS[i - 1]) : foot), hi = Math.max(foot, i < 4 ? Math.min(h, STEPS[i + 1]) : foot)
      if (lo < h - 0.2) s.cross('brick', i * bay, z(lo), z(h) - 0.2, -(y1 - y0), 0, false)
      if (hi < h - 0.2) s.cross('brick', (i + 1) * bay, z(hi), z(h) - 0.2, -(y1 - y0), 0, true)
      // The coping, corbelled out on every side; the hoist tower stops it on the south wall.
      if (y === S && i === 2) return
      const o = 0.28, a = y === S && i === 3 ? MID + 2.1 : X0 + i * bay - (i && STEPS[i - 1] > h ? 0 : o), b = y === S && i === 1 ? MID - 2.1 : X0 + (i + 1) * bay + (i < 4 && STEPS[i + 1] > h ? 0 : o)
      const ring = (g: number): XY[] => [[a + (g ? 0.14 : 0), y0 - o + g], [b - (g ? 0.14 : 0), y0 - o + g], [b - (g ? 0.14 : 0), y1 + o - g], [a + (g ? 0.14 : 0), y1 + o - g]]
      if (fine) k.box(ring(0.14), z(h) - 0.42, z(h) - 0.2, 'brick', 'brick', true)
      k.box(ring(0), z(h) - 0.2, z(h), 'coping', 'coping', true)
    })
    if (fine) for (let i = 1; i < 5; i++) for (const w of [s, n]) {
      const q = w === s ? i : 5 - i
      pilaster(w, i * bay, Math.min(STEPS[q], STEPS[q - 1]) - 0.42, Math.max(foot, EAVE), 0.3)
    }
  }
  stepped(N, -0.65, EAVE); stepped(S, 0.65, EAVE); stepped(FIRE - 0.3, 0.6, EAVE)

  // ---- The shallow gabled roof, white; hoist tower on the south wall
  const [r0, r1]: [V3, V3] = [[MID, S + 0.3, z(RIDGE)], [MID, N - 0.3, z(RIDGE)]]
  roof.quad([X1, S + 0.3, z(EAVE) + 0.25], [X1, N - 0.3, z(EAVE) + 0.25], r1, r0)
  roof.quad([X0, N - 0.3, z(EAVE) + 0.25], [X0, S + 0.3, z(EAVE) + 0.25], r0, r1)
  const box = (x0: number, x1: number, y0: number, y1: number, a: number, b: number, m: string, top = m, under = false) => k.box([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z(a), z(b), m, top, under)
  box(MID - 2.1, MID + 2.1, S - 0.02, S + 3.9, EAVE, 28.1, 'brick')
  box(MID - 2.25, MID + 2.25, S - 0.17, S + 4.05, 28.1, 28.35, 'coping', 'coping', true)
  if (fine) {
    // The panel sunk in the tower's front, as a proud frame.
    const w = new Wall(k, [MID - 2.1, S - 0.02], [MID + 2.1, S - 0.02])
    for (const s of [0.35, 3.85]) w.block('brick', s - 0.35, s + 0.35, z(EAVE), z(28.1), 0, 0.12)
    w.block('brick', 0.7, 3.5, z(27.5), z(28.1), 0, 0.12, true)
  }
  box(14, 15.5, -69.6, -68, 23.5, 25, 'steel')

  // ---- Open steel frame round the cooling plant on the roof
  const [fx0, fx1, fy0, fy1, ft] = [10.6, 25.4, -57.6, -49.4, 28], b = fine ? 0.13 : 0.2
  const nx = fine ? 6 : 3
  for (const y of [fy0, fy1]) {
    for (let i = 0; i <= nx; i++) { const x = fx0 + ((fx1 - fx0) * i) / nx; box(x - b, x + b, y - b, y + b, 23.4, ft, 'steel') }
    for (const h of fine ? [25.7, ft] : [ft]) box(fx0 - b, fx1 + b, y - b, y + b, h - 0.2, h, 'steel', 'steel', true)
  }
  for (const x of [fx0, fx1]) {
    if (fine) for (const y of [-54.9, -52.1]) box(x - b, x + b, y - b, y + b, 23.4, ft, 'steel')
    for (const h of fine ? [25.7, ft] : [ft]) box(x - b, x + b, fy0 + b, fy1 - b, h - 0.2, h, 'steel', 'steel', true)
  }
  box(12.4, 15.8, -56.4, -52.4, 23.4, 25.3, 'steel'); box(17.4, 21, -56.6, -52.6, 23.4, 26.1, 'steel')

  // ---- The courtyard side: a lean-to canopy, and two fire balconies
  const cy0 = -71, cy1 = -34, lean = (x: number) => 9.15 - ((X0 - x) / 3.4) * 0.7
  const q = (x: number, y: number, d: number): V3 => [x, y, z(lean(x)) + d]
  k.parts.steel.quad(q(6, cy1, 0), q(6, cy0, 0), q(X0, cy0, 0), q(X0, cy1, 0))
  k.parts.steel.quad(q(X0, cy1, -0.2), q(X0, cy0, -0.2), q(6, cy0, -0.2), q(6, cy1, -0.2))
  k.parts.steel.quad(q(6, cy1, -0.2), q(6, cy0, -0.2), q(6, cy0, 0), q(6, cy1, 0))
  k.parts.steel.quad(q(6, cy0, -0.2), q(X0, cy0, -0.2), q(X0, cy0, 0), q(6, cy0, 0))
  k.parts.steel.quad(q(X0, cy1, -0.2), q(6, cy1, -0.2), q(6, cy1, 0), q(X0, cy1, 0))
  for (let i = 0, n = fine ? 8 : 4; i <= n; i++) { const y = cy0 + 0.3 + ((cy1 - cy0 - 0.6) * i) / n; box(6.1, 6.3, y - 0.1, y + 0.1, BASE, 8.3, 'coping') }
  if (fine) for (const r of [ROWS[0], ROWS[1]]) {
    const s = N - (pairs[3] - 0.1), f = z(r) - WH - 0.4
    west.block('steel', s - 1.9, s + 1.9, f, f + 0.15, 0, 1.2, true)
    const rail = west.out(1.15)
    for (const h of [0.6, 1.1]) { rail.block('steel', s - 1.9, s + 1.9, f + h, f + h + 0.07, -0.04, 0.03, true); rail.behind('steel', s - 1.9, s + 1.9, f + h, f + h + 0.07, -0.04) }
    for (const d of [-1.86, -0.62, 0.62, 1.86]) { rail.block('steel', s + d - 0.04, s + d + 0.04, f + 0.15, f + 1.1, -0.04, 0.03); rail.behind('steel', s + d - 0.04, s + d + 0.04, f + 0.15, f + 1.1, -0.04) }
  }
  return k
}

if (import.meta.main) {
  for (const fine of [false, true]) {
    const k = build(fine)
    console.log(Object.entries(k.parts).map(([n, p]) => `${n} ${p.triangles}`).join(', '))
    await k.write('dur-lucky-strike-building', `dur-lucky-strike-building${fine ? '.detail' : ''}.glb`, ...ANCHOR)
  }
}
