/**
 * Durham Arts Council (Royall Center for the Arts), 120 Morris Street, Durham,
 * North Carolina. Built 1906 as Durham High School; remodelled 1926 by Milburn
 * and Heister as City Hall, who took off the dome and added the cornice and
 * stucco; glass lobby and stairs 1988, DTW Architects. Original procedural
 * geometry, CC0-1.0.
 *
 *   bun generators/dur-arts-council.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 * The frame is dur-carolina-theatre's: x east, y north, metres from the mean
 * of that building's OSM outline, bearing 0; it stands against that theatre's
 * west wall (x -34.8). Heights below are above the ground at the north-west
 * corner, which is G over the lowest ground, the north-east corner.
 *
 * HEIGHTS (no lidar covers Durham): joint camera fit of a1-a3 below to the OSM
 *   outline, 1 to 4 px rms, +/- 0.3 m: parapet 12.5, cornice 11.2, wall head
 *   9.25, base course 1.28; lobby eave 8.9 and ridge 11.7; glass stairs 7.9
 *   and 8.3. Windows from the walls rectified with those cameras, +/- 0.1 m.
 * PLAN: OSM way/30980030. The west front is symmetrical about y = -5.05, which
 *   the fit gives too. The north stair bay is not in OSM.
 * ESTIMATED: the hipped roofs behind the parapet (outline from NC OneMap
 *   aerials, height 1.6 m, as no photo shows them); the plain east strip's
 *   height (9.8); the south side's ground floor behind a fence, taken as the
 *   north's; the pylon's place on the lawn, +/- 2 m.
 *
 * SIGNS, beyond STYLE.md "Famous signs" as the user asked for real lettering:
 *   the pylon on the front lawn, ROYALL CENTER FOR THE ARTS over DURHAM ARTS
 *   COUNCIL and the number 120, traced from a4; detail model only, as it
 *   cannot be read from afar. Left out: the small dedication line on it, and
 *   the banner hung indoors behind the lobby's south glass.
 * No clock, dome or cupola: the photos show none, and the register says the
 *   dome went in 1926. NIGHT: no night photo found, so only the glass glows.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Durham_Arts_Council_Building_(Old_Durham_High_School_Durham_City_Hall),_Durham,_NC_(<n>).jpg,
 *   Warren LeMay, CC0, 2019: a1 49140166361, a2 49140363307, a3 49140361247
 *   a4 DurhamArtsCouncil.jpg, Willthacheerleader18, CC BY-SA 4.0, 2019
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * PUBLISHED: Downtown Durham Historic District, additional documentation
 *   (2012), https://files.nc.gov/ncdcr/nr/DH1692ad.pdf.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { letters } from './dur-kress-building'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const G = 2.3
const up = (z: number) => z + G
const MID = -5.05, HEAD = 9.25, TOP = 12.5

const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** The pylon's bold slab-serif capitals on a cap height of 1: [advance, strokes, serifs as centre and half width]. */
const SERIF: Record<string, [number, Pt[][], [number, number, number][]]> = {
  A: [0.95, [[[0.14, 0.04], [0.46, 0.94], [0.8, 0.04]], [[0.26, 0.33], [0.66, 0.33]]], [[0.14, 0.04, 0.14], [0.8, 0.04, 0.16]]],
  C: [0.88, [[[0.76, 0.72], [0.7, 0.86], [0.48, 0.92], [0.22, 0.8], [0.11, 0.5], [0.22, 0.18], [0.48, 0.08], [0.72, 0.16], [0.78, 0.3]]], []],
  D: [0.92, [[[0.2, 0.06], [0.2, 0.94], [0.48, 0.94], [0.72, 0.8], [0.81, 0.5], [0.72, 0.2], [0.48, 0.06], [0.2, 0.06]]], [[0.14, 0.94, 0.12], [0.14, 0.06, 0.12]]],
  E: [0.82, [[[0.7, 0.72], [0.7, 0.94], [0.2, 0.94], [0.2, 0.06], [0.72, 0.06], [0.74, 0.28]], [[0.2, 0.52], [0.54, 0.52]]], [[0.14, 0.94, 0.12], [0.14, 0.06, 0.12]]],
  F: [0.78, [[[0.68, 0.72], [0.68, 0.94], [0.2, 0.94], [0.2, 0.06]], [[0.2, 0.5], [0.54, 0.5]]], [[0.14, 0.94, 0.12], [0.2, 0.05, 0.17]]],
  H: [0.98, [[[0.2, 0.06], [0.2, 0.94]], [[0.76, 0.06], [0.76, 0.94]], [[0.2, 0.52], [0.76, 0.52]]], [[0.2, 0.94, 0.17], [0.2, 0.06, 0.17], [0.76, 0.94, 0.17], [0.76, 0.06, 0.17]]],
  I: [0.44, [[[0.22, 0.06], [0.22, 0.94]]], [[0.22, 0.94, 0.17], [0.22, 0.06, 0.17]]],
  L: [0.78, [[[0.2, 0.94], [0.2, 0.06], [0.68, 0.06], [0.71, 0.3]]], [[0.2, 0.94, 0.17], [0.14, 0.06, 0.12]]],
  M: [1.12, [[[0.18, 0.06], [0.22, 0.94]], [[0.24, 0.9], [0.55, 0.12]], [[0.55, 0.12], [0.86, 0.9]], [[0.88, 0.94], [0.94, 0.06]]], [[0.18, 0.06, 0.14], [0.94, 0.06, 0.16]]],
  N: [0.98, [[[0.2, 0.06], [0.2, 0.94]], [[0.2, 0.92], [0.76, 0.08]], [[0.76, 0.06], [0.76, 0.94]]], [[0.2, 0.06, 0.15], [0.76, 0.94, 0.15]]],
  O: [0.96, [[[0.48, 0.92], [0.2, 0.8], [0.11, 0.5], [0.2, 0.2], [0.48, 0.08], [0.76, 0.2], [0.85, 0.5], [0.76, 0.8], [0.48, 0.92]]], []],
  R: [0.92, [[[0.2, 0.06], [0.2, 0.94], [0.5, 0.94], [0.66, 0.84], [0.66, 0.62], [0.5, 0.5], [0.2, 0.5]], [[0.44, 0.5], [0.78, 0.05]]], [[0.14, 0.94, 0.12], [0.2, 0.05, 0.17], [0.82, 0.05, 0.1]]],
  S: [0.74, [[[0.6, 0.74], [0.54, 0.88], [0.35, 0.92], [0.17, 0.82], [0.17, 0.64], [0.36, 0.52], [0.56, 0.4], [0.6, 0.22], [0.44, 0.08], [0.22, 0.1], [0.12, 0.28]]], []],
  T: [0.84, [[[0.1, 0.72], [0.12, 0.94], [0.72, 0.94], [0.74, 0.72]], [[0.42, 0.94], [0.42, 0.06]]], [[0.42, 0.05, 0.18]]],
  U: [0.96, [[[0.2, 0.94], [0.2, 0.36], [0.28, 0.14], [0.48, 0.07], [0.68, 0.14], [0.76, 0.36], [0.76, 0.94]]], [[0.2, 0.94, 0.16], [0.76, 0.94, 0.15]]],
  Y: [0.9, [[[0.14, 0.94], [0.45, 0.48], [0.76, 0.94]], [[0.45, 0.48], [0.45, 0.06]]], [[0.14, 0.94, 0.14], [0.76, 0.94, 0.14], [0.45, 0.05, 0.17]]],
  '1': [0.5, [[[0.1, 0.78], [0.26, 0.92], [0.26, 0.06]]], [[0.26, 0.05, 0.17]]],
  '2': [0.72, [[[0.12, 0.72], [0.2, 0.88], [0.4, 0.92], [0.56, 0.8], [0.54, 0.6], [0.14, 0.08], [0.6, 0.08], [0.64, 0.24]]], []],
  '0': [0.76, [[[0.38, 0.92], [0.18, 0.76], [0.12, 0.5], [0.18, 0.22], [0.38, 0.08], [0.58, 0.22], [0.64, 0.5], [0.58, 0.76], [0.38, 0.92]]], []],
  ' ': [0.4, [], []],
}

function build(detail: boolean) {
  const k = new Kit({
    stucco: finish('arts-council-stucco', 0xdccdb4),
    white: finish('arts-council-white', 0xf4efe6),
    window: PALETTE.window,
    roof: PALETTE.roof,
    metal: finish('standing-seam', 0xb9c1c6, 0.6),
    ...(detail ? { shade: finish('stucco-shade', 0xb8a88f), letter: finish('sign-letter', 0x59636b) } : {}),
  }, 'stucco', detail)
  const B = 'stucco', T = 'white'

  // ---- The school of 1906: an H on plan, its bar to the west
  const ring: XY[] = [
    [-68.1, 17.67], [-68.1, 8.87], [-66.2, 8.87], [-66.2, MID + 6.05], [-67.3, MID + 6.05], [-67.3, MID - 6.05], [-66.2, MID - 6.05],
    [-66.2, -18.97], [-68.1, -18.97], [-68.1, -28.37], [-55.8, -28.37], [-55.8, -32.2], [-38.8, -32.2], [-38.8, 21.06], [-56.3, 21.06], [-56.3, 17.67],
  ]
  const walls = k.ring(ring), EAST = 12
  walls.forEach((w, i) => {
    if (i === EAST) { w.rect(B, 0, w.L, up(9), up(HEAD)); w.rect(B, w.L - 1.7, w.L, 0, up(9)); w.block(B, w.L - 1.7, w.L, up(1.05), up(1.28), 0, 0.1, true); return }
    w.rect(B, 0, w.L, 0, up(HEAD))
  })
  // Architrave, frieze, dentils, cornice, and the tall blocking course over it.
  k.course(ring, detail
    ? [[0.02, up(HEAD)], [0.1, up(HEAD)], [0.1, up(9.55)], [0.2, up(9.62)], [0.2, up(9.74)], [0.04, up(9.76)], [0.04, up(10.25)], [0.16, up(10.3)], [0.16, up(10.52)], [0.26, up(10.56)], [0.26, up(10.86)], [0.72, up(10.86)], [0.72, up(11)], [0.82, up(11.2)], [0.05, up(11.3)], [0.05, up(12.25)], [0.18, up(12.36)], [0.18, up(TOP)]]
    : [[0, up(HEAD)], [0.14, up(9.3)], [0.14, up(9.74)], [0.05, up(9.76)], [0.05, up(10.3)], [0.26, up(10.6)], [0.75, up(10.86)], [0.82, up(11.2)], [0.05, up(11.3)], [0.05, up(12.3)], [0.18, up(TOP)]], T)
  const lip = k.inset(ring, -0.18)
  k.roof(lip, up(TOP), up(11.5), 0.6, 'roof', 0.05, T)
  // Base course.
  walls.forEach((w, i) => { if (i !== EAST) w.block(B, 0, w.L, up(1.05), up(1.28), 0, 0.1, true) })
  if (detail) {
    walls.forEach((w) => {
      // The central bay's sides are buried in the lobby roof's flashing; brackets there would only crowd it.
      if (w.L < 1.5) return
      const nb = Math.max(2, Math.round(w.L / 0.72))
      for (let j = 0; j <= nb; j++) w.block(T, 0.0 + (j * w.L) / nb - 0.12, (j * w.L) / nb + 0.12, up(10.6), up(10.86), 0.26, 0.66, true)
      const nd = Math.round(w.L / 0.36)
      for (let j = 0; j < nd; j++) w.rect('shade', ((j + 0.3) * w.L) / nd, ((j + 0.7) * w.L) / nd, up(10.31), up(10.51), 0.17)
      for (const z of [11.62, 11.95]) w.rect('shade', 0, w.L, up(z) - 0.015, up(z) + 0.015, 0.06)
    })
  }

  // The hipped roofs behind the parapet, each a skirt round a flat top.
  for (const [r, t, h] of [[rect(-57, -40.3, 6.5, 19.6), 3, 1.6], [rect(-55, -40.3, -30.7, -17.5), 3, 1.6], [rect(-59, -39.4, -15.2, 4.2), 4, 1.7], [rect(-66.4, -55, -26.8, 16.1), 2.6, 1.5]] as [XY[], number, number][]) {
    const at = (q: XY[], z: number) => q.map(([x, y]) => [x, y, z] as V3), i = k.inset(r, t)
    k.parts.metal.loft([at(r, up(11.5)), at(i, up(11.5 + h))]); k.lid(i, up(11.5 + h), 'metal')
  }
  // The raised block behind the lobby's ridge.
  k.box(rect(-67.36, -65, MID - 2.6, MID + 2.6), up(11.2), up(12.75), T)
  if (detail) for (const [x0, x1, y0, y1] of [[-56.5, -53.7, 7, 10.7], [-62.3, -60.5, -16, -13.2], [-58.7, -56.2, -20, -17.7]]) k.box(rect(x0, x1, y0, y1), up(12), up(13.7), T, 'metal')

  // ---- Openings
  /** A sash window in a white frame. */
  const sash = (w: Wall, s: number, z0: number, z1: number, h = 0.5) => {
    if (detail) {
      w.block(T, s - h - 0.1, s + h + 0.1, up(z0) - 0.08, up(z1) + 0.1, 0, 0.05)
      w.rect('window', s - h + 0.04, s + h - 0.04, up(z0), up(z1), 0.08)
      w.rect(T, s - h, s + h, up((z0 + z1) / 2) - 0.045, up((z0 + z1) / 2) + 0.045, 0.1)
    } else w.rect('window', s - h, s + h, up(z0), up(z1), 0.06)
  }
  const rows: [number, number][] = [[2.4, 4.75], [6.75, 9.05]]
  const quoin = (w: Wall, a: number, b: number) => {
    w.block(B, a, b, up(1.28), up(HEAD), 0, 0.09)
    if (detail) for (let z = 1.68; z < 9; z += 0.42) w.rect('shade', a, b, up(z) - 0.02, up(z) + 0.02, 0.1)
  }
  const fill = (w: Wall, at: number[]) => {
    for (const s of at) for (const [a, b] of rows) sash(w, s, a, b)
    if (detail) for (const z of [2.12, 6.5]) w.block(B, 0.05, w.L - 0.05, up(z) - 0.06, up(z) + 0.04, 0, 0.06, true)
  }
  const [pn, , r0, , , , r1, , ps] = walls, south = walls[11], north = walls[13]
  fill(pn, [1.65, 3.85, 6.05]); quoin(pn, 0, 0.95); quoin(pn, 7.5, 8.8)
  fill(ps, [2.6, 4.9, 7.4]); quoin(ps, 0, 1.3); quoin(ps, ps.L - 0.95, ps.L)
  fill(north, [2.75, 5.2, 7.7, 11, 13.4, 15.9]); for (const [a, b] of [[0, 1.3], [8.55, 9.6], [north.L - 0.95, north.L]]) quoin(north, a, b)
  fill(south, [1.6, 4.1, 6.6, 9.9, 12.4, 14.9]); for (const [a, b] of [[0, 0.95], [7.9, 9.15], [south.L - 1.1, south.L]]) quoin(south, a, b)
  // The recessed bays: two windows between flat pilasters.
  for (const [w, flip] of [[r0, false], [r1, true]] as [Wall, boolean][]) {
    const at = (s: number) => (flip ? s : w.L - s)
    fill(w, [at(2.1), at(5.2)])
    for (const s of [0.55, 3.65, 6.7]) { const c = at(s); w.block(B, c - 0.35, c + 0.35, up(1.28), up(8.9), 0, 0.12); w.block(T, c - 0.42, c + 0.42, up(8.9), up(HEAD), 0, 0.2, true) }
  }
  // Basement windows show where the ground falls away along Morgan Street.
  for (const s of [2.75, 7.7, 11, 15.9]) sash(north, s, -0.95, 0.45, 0.48)
  if (detail) for (const [w, s] of [[north, 8.35], [south, 9.3]] as [Wall, number][]) { w.block(T, s - 0.07, s + 0.07, w === north ? 0 : up(0.2), up(9.9), 0.05, 0.22); w.block(T, s - 0.3, s + 0.3, up(9.9), up(10.3), 0.04, 0.4, true) }

  // ---- The plain strip between the school and the theatre
  {
    const r = rect(-38.8, -34.85, -34.3, 19.4)
    k.ring(r).forEach((w, i) => { if (i !== 3) w.rect(B, 0, w.L, 0, up(9.7)); else w.rect(B, w.L - 2.1, w.L, 0, up(9.7)) })
    k.roof(r, up(9.8), up(9.4), 0.3, 'roof', 0.1, T)
  }

  // ---- The two glass stairs: a sheet of glass, white bars, a lean-to roof
  const stair = (a: XY, b: XY, out: number, sill: number, head: number, bays: number) => {
    const w = k.wall(a, b).out(out), HI = head + 1.35, open = up(sill)
    w.rect(B, 0, w.L, 0, open); w.level(T, 0, w.L, open, -0.12, 0)
    w.rect('window', 0, w.L, open, up(head), -0.1)
    k.parts.metal.quad(w.p(0, up(head), 0), w.p(w.L, up(head), 0), w.p(w.L, up(HI), -out), w.p(0, up(HI), -out))
    for (const [s, fwd] of [[0, false], [w.L, true]] as [number, boolean][]) {
      // The raking end, solid below and glass above.
      const dIn = -out, q = (z0: number, z1o: number, z1i: number, m: string, o: number) => {
        const e = fwd ? s + o : s - o, g: [V3, V3, V3, V3] = [w.p(e, z0, 0), w.p(e, z0, dIn), w.p(e, z1i, dIn), w.p(e, z1o, 0)]
        if (fwd) k.parts[m].quad(...g); else k.parts[m].quad(g[3], g[2], g[1], g[0])
      }
      q(0, open, open, B, 0); q(open, up(head), up(HI), 'window', 0)
      if (detail) {
        const bar = (d0: number, d1: number, z0: number, z1: number) => { const e = fwd ? s + 0.04 : s - 0.04, g: [V3, V3, V3, V3] = [w.p(e, z0, d1), w.p(e, z0, d0), w.p(e, z1, d0), w.p(e, z1, d1)]; if (fwd) k.parts[T].quad(...g); else k.parts[T].quad(g[3], g[2], g[1], g[0]) }
        for (const f of [1 / 3, 2 / 3]) bar(-out * f - 0.04, -out * f + 0.04, open, up(head + f * 1.35))
        for (const z of [sill + (head - sill) * 0.35, sill + (head - sill) * 0.69]) bar(-out, 0, up(z) - 0.04, up(z) + 0.04)
      }
    }
    // Frame: posts at the corners, a rail at the eave, and the bars between.
    const t = detail ? 0.045 : 0.09, step = detail ? 1 : 2
    for (let i = 0; i <= bays; i += step) { const s = Math.min(w.L - t, Math.max(t, (i * w.L) / bays)), f = i === 0 || i === bays ? 4 : 1; w.rect(T, Math.max(0, s - t * f), Math.min(w.L, s + t * f), open, up(head), -0.04) }
    for (const z of [sill + (head - sill) * 0.35, sill + (head - sill) * 0.69]) w.rect(T, 0, w.L, up(z) - t, up(z) + t, -0.03)
    w.rect(T, 0, w.L, up(head) - 0.12, up(head), 0.01)
    if (detail) {
      for (let i = 0; i <= bays; i++) { const s = (i * w.L) / bays; k.parts[T].quad(w.p(s - 0.05, up(head) + 0.05, 0), w.p(s + 0.05, up(head) + 0.05, 0), w.p(s + 0.05, up(HI) + 0.05, -out), w.p(s - 0.05, up(HI) + 0.05, -out)) }
      // Opening lights along the bottom.
      for (const i of [1, 3, 6, 8]) { const a0 = (i * w.L) / bays, a1 = ((i + 1) * w.L) / bays; w.rect(T, a0, a1, open + 0.85, open + 0.94, -0.02) }
    }
    return w
  }
  stair([-56.3, 17.67], [-67.25, 17.67], 3.7, 1.54, 8.2, 10)
  stair([-67.4, -28.37], [-55.8, -28.37], 3.7, 0.7, 7.9, 11)
  if (detail) {
    // The white barrel awning over the south stair's side door, and the door.
    const w = k.wall([-67.4, -28.37], [-67.4, -32.07]), c = 0.95, r = 0.62, z = up(2.45)
    w.rect(T, c - 0.5, c + 0.5, up(0.05), up(2.2), 0.05); w.rect('window', c - 0.38, c + 0.38, up(0.2), up(2.05), 0.08)
    const arc = Array.from({ length: 9 }, (_, i): Pt => [c + r * Math.cos((Math.PI * i) / 8), z + r * Math.sin((Math.PI * i) / 8)])
    for (let i = 0; i < 8; i++) { const [p, q] = [arc[i], arc[i + 1]]; k.parts[T].quad(w.p(...p, 0.75), w.p(...p, 0), w.p(...q, 0), w.p(...q, 0.75)); k.parts[T].tri(w.p(c, z, 0.75), w.p(...p, 0.75), w.p(...q, 0.75)) }
    w.level(T, c - r, c + r, z, 0, 0.75, false)
  }

  // ---- The glass lobby: a temple front, its columns set in the glass
  {
    const x0 = -79.75, x1 = -66.5, y0 = MID - 5.9, y1 = MID + 5.9, EAVE = 8.05, floor = 0.15, RZ = 11.75
    const s = k.wall([x0, y0], [x1, y0]), n = k.wall([x1, y1], [x0, y1]), w = k.wall([x0, y1], [x0, y0])
    const IN = -0.22
    /** Glass between square columns, given by their centres. */
    const front = (f: Wall, cols: number[], from: number, to: number) => {
      f.rect(B, from, to, 0, up(floor + 0.12), 0)
      f.level(B, from, to, up(floor + 0.12), IN, 0)
      f.rect('window', from, to, up(floor), up(EAVE), IN)
      for (const c of cols) f.block(B, c - 0.33, c + 0.33, up(floor), up(EAVE), IN, 0.04)
      for (const z of [0.95, 3.1, 5.75]) if (detail || z > 1) f.rect(T, from, to, up(z) - (detail ? 0.045 : 0.07), up(z) + (detail ? 0.045 : 0.07), IN + 0.04)
      if (detail) for (let i = 0; i < cols.length - 1; i++) {
        const [a, b] = [cols[i] + 0.33, cols[i + 1] - 0.33], m = b - a > 1.4 ? 3 : 2
        for (let j = 1; j < m; j++) { const c = a + ((b - a) * j) / m; f.rect('shade', c - 0.03, c + 0.03, up(floor), up(EAVE), IN + 0.03) }
      }
    }
    // Column places from photo a1: bays of 1.3, 2.4, 2.5, 2.4 and 2.25 m from the school outwards.
    const X = [-67.9, -69.7, -72.2, -74.7, -77.15, -79.42]
    front(s, X.map((x) => x - x0), 0, x1 - x0); front(n, X.map((x) => x1 - x), 0, x1 - x0)
    front(w, [0.33, 3.05, 5.9, 8.75, 11.47], 0, w.L)
    // Doors in the third bay out on both long sides, and in the middle of the front.
    for (const [f, c] of [[s, -73.45 - x0], [n, x1 + 73.45]] as [Wall, number][]) {
      f.block(T, c - 0.92, c + 0.92, up(floor), up(3.1), IN, IN + 0.1)
      for (const [a, b] of [[-0.82, -0.3], [-0.12, 0.72]]) f.rect('window', c + a, c + b, up(floor + 0.15), up(2.85), IN + 0.13)
    }
    // Entablature round three sides, then the roof and the open glass gable.
    const O = 0.3, box = (o: number, z: number): V3[] => [[x1, y1 + o, z], [x0 - o, y1 + o, z], [x0 - o, y0 - o, z], [x1, y0 - o, z]]
    const st: [number, number][] = detail ? [[0.04, EAVE], [0.04, 8.35], [0.12, 8.38], [0.12, 8.6], [O, 8.66], [O, 8.92]] : [[0.05, EAVE], [0.05, 8.5], [O, 8.66], [O, 8.92]]
    for (let i = 0; i < st.length - 1; i++) { const [a, b] = [box(st[i][0], up(st[i][1])), box(st[i + 1][0], up(st[i + 1][1]))]; for (let j = 0; j < 3; j++) k.parts[T].quad(a[j], a[j + 1], b[j + 1], b[j]) }
    // Its underside over the glass.
    for (const f of [s, n, w]) f.level(T, 0, f.L, up(EAVE), IN, 0.05, false)
    const E = up(8.92), xa = x0 - O, RI: V3 = [xa, MID, up(RZ)], RO: V3 = [x1 + 1, MID, up(RZ)], ya = y1 + O, yb = y0 - O
    k.parts.metal.quad(RO, [x1 + 1, ya, E], [xa, ya, E], RI); k.parts.metal.quad(RI, [xa, yb, E], [x1 + 1, yb, E], RO)
    if (detail) for (let x = xa + 0.55; x < -67.4; x += 0.6) for (const y of [ya, yb]) {
      const g: [V3, V3, V3, V3] = [[x, y, E + 0.07], [x + 0.08, y, E + 0.07], [x + 0.08, MID, up(RZ) + 0.07], [x, MID, up(RZ) + 0.07]]
      if (y < MID) k.parts[T].quad(...g); else k.parts[T].quad(g[3], g[2], g[1], g[0])
    }
    // Gable: glass set back behind a white raking cornice.
    const slope = (up(RZ) - E) / (ya - MID), hw = ya - MID
    const tri = (m: string, x: number, t: number) => { const h = hw - t / slope; k.parts[m].tri([x, MID + h, E], [x, MID - h, E], [x, MID, E + h * slope]) }
    tri('window', xa + 0.35, 0)
    const RT = 0.42, h2 = hw - RT / slope
    for (const m of [1, -1]) {
      const o0: V3 = [xa, MID + m * hw, E], o1: V3 = [xa, MID, up(RZ)], i0: V3 = [xa, MID + m * h2, E], i1: V3 = [xa, MID, up(RZ) - RT]
      const b0: V3 = [xa + 0.35, MID + m * h2, E], b1: V3 = [xa + 0.35, MID, up(RZ) - RT]
      if (m > 0) { k.parts[T].quad(o0, i0, i1, o1); k.parts[T].quad(i0, b0, b1, i1) } else { k.parts[T].quad(o1, i1, i0, o0); k.parts[T].quad(i1, b1, b0, i0) }
    }
    k.parts[T].quad([xa + 0.35, yb, E], [xa, yb, E], [xa, ya, E], [xa + 0.35, ya, E])
    const gw = k.wall([xa + 0.35, ya], [xa + 0.35, yb])
    for (const y of detail ? [-3.1, 0, 3.1] : [0]) gw.rect(T, gw.L / 2 + y - 0.06, gw.L / 2 + y + 0.06, E, E + (hw - Math.abs(y)) * slope - RT, 0.03)
  }

  // ---- The pylon on the front lawn, lettered on both faces
  {
    const cx = -78.3, cy = 14, H = 0.36, D = 0.1, foot = 0.22, K = 0.81, Q = (z: number) => foot + (z + 0.6) * K
    k.box(rect(cx - 0.62, cx + 0.62, cy - 0.45, cy + 0.45), 0, up(foot), B, T)
    const panels: [number, number][] = [[-0.45, 1.45], [1.55, 2.02], [2.09, 2.9]]
    for (const [z0, z1] of panels) k.box(rect(cx - H, cx + H, cy - D, cy + D), up(Q(z0)), up(Q(z1)), T, T, true)
    if (detail) {
      k.box(rect(cx - H + 0.05, cx + H - 0.05, cy - D + 0.05, cy + D - 0.05), up(foot), up(Q(2.12)), 'letter')
      const lines: [string, number, number, number][] = [['ROYALL', 2.705, 0.135, 0.66], ['CENTER', 2.52, 0.135, 0.69], ['FOR THE', 2.33, 0.1, 0.44], ['A R T S', 2.17, 0.1, 0.44], ['DURHAM', 1.11, 0.15, 0.77], ['ARTS', 0.92, 0.15, 0.46], ['COUNCIL', 0.73, 0.15, 0.76], ['120', -0.3, 0.17, 0.34]]
      for (const f of [k.wall([cx + H, cy + D], [cx - H, cy + D]), k.wall([cx - H, cy - D], [cx + H, cy - D])]) for (const [text, z0, h0, w0] of lines) {
        const z = Q(z0), h = h0 * K, width = w0 * K
        const total = [...text].reduce((n, c) => n + SERIF[c][0], 0), sx = width / total
        let x = H - width / 2
        for (const ch of text) {
          const [adv, strokes, serifs] = SERIF[ch]
          letters(f, 'letter', strokes.map((p) => p.map(([u, v]) => [x + u * sx, up(z) + v * h] as Pt)), h * 0.17, (p) => p, 0, 0.02, true)
          for (const [u, v, r] of serifs) f.rect('letter', x + (u - r) * sx, x + (u + r) * sx, up(z) + (v - (v < 0.5 ? 0.085 : 0.05)) * h, up(z) + (v + (v > 0.5 ? 0.085 : 0.05)) * h, 0.021)
          x += adv * sx
        }
      }
    }
  }
  return k
}

/** The model's anchor in this frame: the middle of the outline. */
export const ANCHOR: XY = [-57.2, -6.5]

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('dur-arts-council', `dur-arts-council${detail ? '.detail' : ''}.glb`, ...ANCHOR)
}
