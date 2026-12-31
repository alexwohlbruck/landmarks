/**
 * The Museum of Modern Art, 11 West 53rd Street, New York, procedural,
 * CC0-1.0, no textures. Writes the low model and the detail model.
 *   bun generators/nyc-moma.ts
 *
 * Frame: x = along 53rd Street towards Fifth Avenue, y = towards 54th
 * Street, z up, metres, placed at bearing 29, the Manhattan grid. The code
 * works in the survey frame, whose origin is -73.9771, 40.7615; the parts are
 * moved by (OX, OY) on writing, so the anchor is the middle of the site.
 * y = 0 is the sidewalk at the west end of 53rd Street, 20.2 m NAVD88, the
 * lowest ground it stands on; the east end and 54th Street are 0.5-1 m up.
 *
 * What it is made of, and what is left out
 * - Modelled: the 1939 building (Goodwin and Stone), Philip Johnson's black
 *   steel east wing (1964) with its rear block, Yoshio Taniguchi's gallery
 *   building and office tower west of the garden and the Cullman Education
 *   and Research Building east of it (2004), the garden's canopy and its wall
 *   on 54th Street, Ken Smith's roof garden (2005), and the 53rd Street
 *   canopy and shop porch of the 2019 renovation (Diller Scofidio + Renfro
 *   with Gensler).
 * - The Museum Tower (way/148251193, 1984, Cesar Pelli) and 53W53
 *   (way/261504062, 2019, Jean Nouvel) are left to the map. Each is an
 *   apartment tower with its own OSM outline and its own Wikidata item, and
 *   either would turn a museum 25-34 m high into a skyscraper. Their outlines
 *   run down to the street, so the map draws them whole against this model:
 *   the walls facing them are closed here, and no tower's foot is cut open.
 * - So the galleries of the 2019 expansion are not here: they lie inside
 *   53W53's outline (its lower floors, and the site of the American Folk Art
 *   Museum, 45 West 53rd, which OSM draws as part of 53W53).
 * - The garden's paving, pools, planting and sculpture belong to the map.
 *
 * Evidence
 * - OSM: outlines way/278346578 (MoMA), way/278346573 (the 1939 building),
 *   way/278346567 (the east wing), way/278346550 (Cullman building) and the
 *   parts inside them; way/282907126, the garden wall, 5 m. OSM's 74.8 m for
 *   the office tower agrees with lidar.
 * - Lidar, USGS 3DEP NY_NewYorkCity (flown March–April 2014), read on a 0.5 m grid in this
 *   frame. MEASURED: every roof height and step here (25, 31, 33.5, 75, and
 *   8 m for the garden canopy) and the edges of the porches and roofs.
 * - Photo cameras were solved from 6-10 building corners each; the corners
 *   fall within about 10 px of 1280 for the two photos and the aerial marked (*).
 * - Published: https://en.wikipedia.org/wiki/Museum_of_Modern_Art (dates,
 *   architects, what each phase built).
 *
 * Photos relied on (Wikimedia Commons, commons.wikimedia.org/wiki/File:...)
 * - (*) Museum of Modern Art (MoMA) (51395759113).jpg, ajay_suresh, 2021, CC BY 2.0:
 *   53rd Street, the granite, the blade sign, the entrance and canopy.
 * - (*) MOMAyard.jpg, 2006 or before, CC BY 2.5: the garden from above.
 * - (*) Aerial views of 53w53 building (MoMA Expansion Tower) ... .webm, the
 *   Dronalist, 2020, CC BY 3.0: all the roofs, at 2 min 38 s.
 * - WLA filmlinc MOMA 2.jpg and 4.jpg, Wikipedia Loves Art, CC BY-SA 2.5, and
 *   Museum of Modern Art, New York City - panoramio.jpg, Colin W, CC BY-SA
 *   3.0: the 1939 front.
 * - Museum of Modern Art 01.JPG, 02, 03 and 05, Elisa.rolle, 2014, CC BY-SA
 *   4.0: the garden side of the 1939 building, the west porch.
 * - Museum of Modern Art New York 2005-04-28.jpg, public domain: the east porch.
 * - The Modern (restaurant) 2025 jeh.jpg and MoMA Museum shop (2) 2021
 *   jeh.jpg, Jim.henderson, CC BY-SA 4.0 and CC BY 4.0: the east wing's
 *   street bays, the shop porch.
 * - MoMA exterior (1629399048).jpg, Casper Moller, 2007, CC BY 2.0.
 *
 * Estimated: the heights of the 1939 front's bands (scaled in the WLA photos
 * between the street and the lidar roof), its 22 columns of panels, the plan
 * of its curved canopy, the east wing's bay rhythm above the ground floor and
 * its six storeys, the glazing grid of the office tower, the blotches of the
 * roof garden (their kinds and rough places are from the aerial, not their
 * outlines), and the size of the plant on the roofs.
 *
 * Doubts: no licensed photo shows the 54th Street front of either Taniguchi
 * building, nor the sides on the Museum Tower and 53W53, so they are plain
 * walls. The office tower is only seen from above. The MoMA letters on the
 * blade's west face are assumed from those on its east face.
 */
import { Part, type MaterialSpec, type V3, writeGlb } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { type Rect, type XY, Face, faces, fill, flat, inset, parapet, rect, rim, rod, shell, solid, writeCloser } from './closer-kit'
import { Pen, strokes } from './lettering'

const ID = 'nyc-moma', NAME = 'Museum of Modern Art'

/** The survey frame (OSM and lidar) had its origin at -73.9771, 40.7615; the anchor is this far from it. */
const OX = 12.7, OY = -13.8

function build(D: boolean) {
  const marble = new Part(), dark = new Part(), alum = new Part(), roof = new Part(), win = new Part(), milk = new Part()
  const teal = new Part(), sky = new Part(), black = new Part(), joint = new Part()
  // The low model has six materials: its atrium roof is the pale metal (window glass would glow at night), its black glass is ordinary window, its roof garden is black and white.
  const skylight = D ? sky : alum, blackGlass = D ? black : win, green = D ? teal : roof
  const R = (s0: number, s1: number, z0: number, z1: number): Rect => ({ s0, s1, z0, z1 })
  const E = { ends: true, top: true, under: true }

  /** A flat-roofed block: walls, a pale coping with its back, and a sunk roof. */
  const block = (wall: Part, ring: XY[], z: number, { z0 = 0, cope = marble as Part, w = 0.6, drop = 0.9, top = roof } = {}) => {
    shell(wall, ring, ring, z0, z - 0.45)
    shell(cope, ring, ring, z - 0.45, z - 0.1)
    parapet(cope, top, ring, z, w, drop, 0.1)
  }
  const box = (p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, under = false, bevel = 0) => {
    solid(p, p, rect(x0, y0, x1, y1), z0, z1, bevel)
    if (under) fill(p, rect(x0, y0, x1, y1), z0, false)
  }
  /** A curtain wall drawn on a face: one sheet of glass with upright and level bars on it. */
  const curtain = (f: Face, pane: Part, bar: Part, r: Rect, cols: number, rows: number, w = 0.16, d = 0.05) => {
    f.glass(pane, r, d, cols, rows)
    const out = d + (D ? 0.14 : 0.03)
    const across = (a: Rect, up: boolean) => D ? f.block(bar, a, d, out, { ends: up, top: !up, under: !up }) : f.panel(bar, a, out)
    for (let i = 0; i <= cols; i++) {
      const s = r.s0 + (r.s1 - r.s0) * i / cols
      across(R(Math.max(r.s0, s - w / 2), Math.min(r.s1, s + w / 2), r.z0, r.z1), true)
    }
    for (let k = 0; k <= rows; k++) {
      const z = r.z0 + (r.z1 - r.z0) * k / rows
      across(R(r.s0, r.s1, Math.max(r.z0, z - w / 2), Math.min(r.z1, z + w / 2)), false)
    }
  }
  /** Joints of a panelled wall, close up only. */
  const joints = (f: Face, p: Part, r: Rect, cols: number, rows: number) => {
    if (!D) return
    for (let i = 1; i < cols; i++) { const s = r.s0 + (r.s1 - r.s0) * i / cols; f.panel(p, R(s - 0.05, s + 0.05, r.z0, r.z1), 0.03) }
    for (let k = 1; k < rows; k++) { const z = r.z0 + (r.z1 - r.z0) * k / rows; f.panel(p, R(r.s0, r.s1, z - 0.05, z + 0.05), 0.03) }
  }

  // ---------------------------------------------------------------- the 2004 gallery building, west of the garden
  const W = -74.3
  // The strip along 54th Street, a storey lower than the galleries behind it.
  block(alum, rect(W, 11.8, -9.8, 16.8), 25)
  joints(new Face([-9.8, 16.8], [W, 16.8]), roof, R(0.5, 64, 0.5, 24.4), 16, 5)
  // The galleries, whose roof carries Ken Smith's roof garden.
  const main = rect(W, -2.6, -9.8, 11.8)
  block(alum, main, 33.7, { drop: 0.7 })
  garden()
  // The atrium between the galleries and the two towers, under a glass roof.
  const atrium: XY[] = [[-40.2, -27.8], [-26.2, -27.8], [-26.2, -17.2], [-19, -17.2], [-19, -2.6], [-40.2, -2.6]]
  shell(alum, atrium, atrium, 0, 33.3)
  fill(skylight, atrium, 33.3)
  {
    const nx = D ? 8 : 4, ny = D ? 10 : 5, w = D ? 0.18 : 0.35
    const bar = (a: XY, b: XY) => D ? rod(marble, [...a, 33.3], [...b, 33.3], [0, 0, 1], w, 0.2)
      : flat(marble, [a[0] - (a[0] === b[0] ? w / 2 : 0), a[1] - (a[1] === b[1] ? w / 2 : 0), 33.4], [b[0] + (a[0] === b[0] ? w / 2 : 0), a[1] - (a[1] === b[1] ? w / 2 : 0), 33.4],
        [b[0] + (a[0] === b[0] ? w / 2 : 0), b[1] + (a[1] === b[1] ? w / 2 : 0), 33.4], [a[0] - (a[0] === b[0] ? w / 2 : 0), b[1] + (a[1] === b[1] ? w / 2 : 0), 33.4], [0, 0, 1])
    for (let i = 1; i < nx; i++) { const x = -40.2 + 21.2 * i / nx; bar([x, x < -26.2 ? -28 : -17.2], [x, -2.6]) }
    for (let k = 1; k < ny; k++) { const y = -28 + 25.4 * k / ny; bar([-40.2, y], [y < -17.2 ? -26.2 : -19, y]) }
  }
  // The office tower: milky glass between thin lines, a sunk plant deck with four dark louvred wells, a white penthouse.
  const T = rect(W, -27.8, -40.3, -2.6)
  shell(alum, T, T, 0, 33.4)
  block(milk, T, 75.2, { z0: 33.4, w: 1.1, drop: 1.6, top: roof })
  paneNumbers(milk)
  faces(T).forEach((f, i) => {
    const r = R(0, f.length, i === 1 ? 33.7 : i === 0 ? 33.7 : 33.7, 74.7)
    const rows = D ? 10 : 5, cols = D ? (i % 2 ? 9 : 12) : (i % 2 ? 3 : 4)
    curtain(f, milk, alum, r, cols, rows, D ? 0.2 : 0.32)
  })
  {
    fill(marble, rect(-63.5, -24.5, -44, -6), 73.9)
    for (const x of [-51.5, -60.5]) for (const y of [-22, -13.8]) {
      solid(marble, dark, rect(x, y, x + 4.4, y + 7), 73.9, 74.7, 0)
      if (D) for (let k = 1; k < 5; k++) rod(marble, [x, y + 7 * k / 5, 74.7], [x + 4.4, y + 7 * k / 5, 74.7], [0, 0, 1], 0.18, 0.12)
    }
    block(marble, rect(-73.2, -26.6, -64.6, -10.5), 78, { z0: 73.4, w: 0.5, drop: 0.5 })
    box(dark, -72, -9.5, -66, -4.5, 73.4, 75.4)
  }
  // The galleries on 53rd Street: a white upper block set back over a black front.
  block(marble, rect(W, -40.1, -26.2, -27.8), 33.7)
  front53()

  // The canopy over the west end of the garden, with the full-height glass wall far under it.
  portal(-9.8, 5.8, 16.8, -9.4, false)

  // ---------------------------------------------------------------- the 1939 building by Goodwin and Stone
  goodwinStone()
  // ---------------------------------------------------------------- Philip Johnson's east wing of 1964
  johnson()

  // ---------------------------------------------------------------- the Cullman Education and Research Building, east of the garden
  portal(68, 61, 16.4, -9.2, true)
  block(alum, rect(68, -9.2, 99.6, 16.4), 25)
  joints(new Face([99.6, 16.4], [68, 16.4]), roof, R(0.4, 31.4, 0.5, 24.4), 8, 5)
  block(alum, rect(65.6, -14, 99.6, -9.2), 13.5)
  // Its white upper block with one slot of milky glass, and the long plant screen on it.
  const P = rect(75.5, -8.1, 99.5, 12)
  block(marble, P, 33.7, { z0: 24, w: 1.4, drop: 1 })
  faces(P)[3].glass(milk, R(13, 18.2, 25, 33.2), 0.05, 2, 2)
  joints(faces(P)[3], alum, R(0, 13, 25, 33.2), 5, 2)
  joints(faces(P)[2], alum, R(0, 24, 25, 33.2), 9, 2)
  block(marble, rect(75.6, -8, 99.4, -3.6), 36.2, { z0: 32, w: 0.4, drop: 0.6 })

  // The garden wall on 54th Street, with its gate.
  {
    const f = new Face([61, 16.45], [5.8, 16.95])
    solid(alum, marble, [[5.8, 16.35], [61, 15.85], [61, 16.45], [5.8, 16.95]], 0, 5, 0.08)
    f.panel(dark, R(29, 35.5, 0, 4.4), 0.05)
    if (D) for (let i = 1; i < 12; i++) if (Math.abs(i * 4.6 - 32) > 4) f.panel(roof, R(i * 4.6 - 0.05, i * 4.6 + 0.05, 0.1, 4.9), 0.03)
  }

  return { marble, dark, alum, roof, win, milk, teal, sky, black, joint }

  /** Panes drawn by `shell` rather than `Face.glass` still need numbers. */
  function paneNumbers(p: Part) { for (let i = 0; i < p.uv.length; i += 6) if (p.uv.slice(i, i + 6).every((v) => v === 0)) for (let k = 0; k < 6; k++) p.uv[i + k] = [0, 0, 1, 0, 1, 1][k] }

  /** Ken Smith's roof garden (2005): camouflage in black rubber, white gravel and green glass. */
  function garden() {
    const z = 33.05
    fill(marble, rect(-73, -1.4, -21.5, 10.6), z)
    const blob = (p: Part, cx: number, cy: number, rx: number, ry: number, k: number, up: number) => {
      const n = D ? 20 : 11, ring: XY[] = Array.from({ length: n }, (_, i) => {
        const a = 2 * Math.PI * i / n, q = 1 + 0.26 * Math.sin(2 * a + k) + 0.2 * Math.sin(3 * a + 2.1 * k)
        return [Math.max(-72.9, Math.min(-21.6, cx + rx * q * Math.cos(a))), Math.max(-1.3, Math.min(10.5, cy + ry * q * Math.sin(a)))]
      })
      fan(p, ring, [cx, cy], z + up)
    }
    for (const [x, y, rx, ry, k] of [[-34.5, 1.8, 5.6, 3.4, 1.2], [-26.5, 6.2, 3.4, 2.8, 2.6], [-57, 1.6, 4.4, 3, 0.4], [-45.5, 8, 3.2, 2.2, 3.4], [-68, 7, 3.6, 2.6, 5]]) blob(green, x, y, rx, ry, k, 0.12)
    for (const [x, y, rx, ry, k] of [[-34, 7.6, 6.2, 2.6, 0.2], [-24.4, 1.8, 2, 3.2, 2], [-44, 2, 2.8, 3.4, 1.1], [-59, 8, 4, 2.4, 2.2], [-67, 1.4, 3.8, 2.4, 0.7]]) blob(dark, x, y, rx, ry, k, 0.24)
    // A flat skylight in the middle of it.
    box(skylight, -53.6, 3.2, -48, 7.6, z, z + 0.5)
    if (D) {
      paneNumbers(milk)
      for (let i = 1; i < 5; i++) rod(marble, [-53.6 + 5.6 * i / 5, 3.2, z + 0.5], [-53.6 + 5.6 * i / 5, 7.6, z + 0.5], [0, 0, 1], 0.12, 0.08)
      // The plastic boulders, black on white and white on black.
      for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) {
        const x = -61.4 + i * 0.95 + j * 0.3, y = 3 + j * 1.05 + i * 0.12, d = (i + j) % 2
        solid(d ? dark : marble, d ? dark : marble, inset(rect(x, y, x + 0.75, y + 0.75), 0.02), z + 0.1, z + 0.55, 0.15)
      }
      for (const [x, y] of [[-36.6, 7.4], [-33.2, 7], [-29.8, 7.6], [-24.4, 2]]) solid(marble, marble, rect(x, y, x + 0.9, y + 0.9), z + 0.2, z + 0.7, 0.2)
    }
  }
  function fan(p: Part, ring: XY[], c: XY, z: number) {
    const n: V3 = [0, 0, 1]
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; p.tri([...c, z], [...a, z], [...b, z], undefined, undefined, undefined, [n, n, n]) })
  }

  function front53() {
    const y0 = -44.1, xs = -43.5, base = 7.8, ring = rect(W, y0, -26.2, -40.1)
    // Roof and coping of the front strip.
    parapet(marble, roof, ring, 25, 0.5, 0.8, 0.1)
    const f = new Face([W, y0], [-26.2, y0]), sx = xs - W, L = f.length
    f.panel(marble, R(0, L, 24.2, 24.9))
    // Its ends, closed where 53W53 and the Museum Tower stand against them.
    for (const e of [faces(ring)[1], faces(ring)[3]]) { e.panel(dark, R(0, 4, 0, 24.2)); e.panel(marble, R(0, 4, 24.2, 24.9)) }
    // West: black glass over a glazed shop.
    f.wall(dark, R(0, sx, 0, 24.2))
    f.block(marble, R(0, 4.1, 0, 24.2), 0, 0.12, E)
    new Face([W, y0 - 0.12], [W + 4.1, y0 - 0.12]).glass(milk, R(0.5, 3.6, 0.3, 23.6), 0.04, 1, 6)
    curtain(f, blackGlass, dark, R(4.4, sx - 0.4, 4.9, 23.8), D ? 14 : 6, D ? 10 : 4, D ? 0.14 : 0.42)
    curtain(f, win, D ? alum : dark, R(4.4, sx - 0.4, 0.3, 4.2), D ? 14 : 5, 1, D ? 0.16 : 0.3)
    if (D) { // the shop's glazed porch, 2019
      box(dark, -47.6, y0 - 2.4, -45, y0, 0, 3.4, false, 0.1)
      new Face([-47.6, y0 - 2.4], [-45, y0 - 2.4]).glass(win, R(0.3, 2.3, 0.2, 2.6), 0.04)
    }
    // East: a blank wall of black granite over the entrance.
    f.wall(dark, R(sx, L, base, 24.2))
    joints(f, joint, R(sx, L, base, 24.2), 10, 9)
    // The entrance: a deep recess with a pale lining, a glazed upper wall and doors.
    const deep = 2.4, g = new Face([xs, y0 + deep], [-26.2, y0 + deep]), w = L - sx
    f.opening(marble, null, R(sx, L - 0.02, 0, base), deep)
    g.wall(marble, R(0, w, 0, base))
    curtain(g, win, D ? alum : marble, R(0.4, w - 0.3, 4.7, 7.5), D ? 7 : 4, 1, 0.14)
    g.panel(win, R(0.4, w - 0.3, 0, 4), 0.05); if (D) paneNumbers(win)
    for (let i = 0; i <= (D ? 7 : 3); i++) { const s = 0.4 + (w - 0.7) * i / (D ? 7 : 3); g.block(dark, R(s - 0.12, s + 0.12, 0, 4), 0.05, 0.2, E) }
    // The thin steel canopy of 2019.
    const c: XY[] = [[xs - 0.2, y0 - 5], [-26.3, y0 - 5], [-26.3, y0 + 2], [xs - 0.2, y0 + 2]]
    shell(dark, c, c, 4.25, 4.55); fill(dark, c, 4.55); fill(dark, c, 4.25, false)
    // The sign: a white blade standing out between the granite and the glass.
    const t = 0.45, out = 2.2, z0 = 7.8, z1 = 25.4
    solid(marble, marble, rect(xs - t, y0 - out, xs, y0 + 0.2), z0, z1, 0.05)
    fill(marble, rect(xs - t, y0 - out, xs, y0 + 0.2), z0, false)
    // MoMA, reading upwards on both faces of the blade.
    const pen = new Pen()
    pen.moveTo([0.1, 0]).lineTo([0.1, 1]).moveTo([0.9, 0]).lineTo([0.9, 1]).moveTo([0.16, 0.96]).lineTo([0.5, 0.12]).lineTo([0.84, 0.96])
    pen.moveTo([1.52, 0.35]).circle([1.55, 0.36], 0.28, 0.28, D ? 14 : 8)
    pen.add(pen_M(), 2.05); pen.moveTo([3.2, 0]).lineTo([3.62, 0.96]).lineTo([4.04, 0]).moveTo([3.36, 0.27]).lineTo([3.88, 0.27])
    const h = 1.55, z = 16.2, k = 1.42
    strokes(dark, pen.paths, { width: 0.2, depth: 0.05, flat: true, place: (u, v, q) => [xs + 0.02 + q, y0 - 0.3 - v * h, z + u * k] })
    strokes(dark, pen.paths, { width: 0.2, depth: 0.05, flat: true, place: (u, v, q) => [xs - t - 0.02 - q, y0 - out + 0.3 + v * h, z + u * k] })
  }
  function pen_M() { return new Pen().moveTo([0.1, 0]).lineTo([0.1, 1]).moveTo([0.9, 0]).lineTo([0.9, 1]).moveTo([0.16, 0.96]).lineTo([0.5, 0.12]).lineTo([0.84, 0.96]) }

  /**
   * One of Taniguchi's two garden porches: a roof slab and one side wall
   * framing a full-height glass wall, open to the garden. `back` is the glass
   * plane, `lip` the slab's edge, `y1` the 54th Street side, `y0` the other.
   */
  function portal(back: number, lip: number, y1: number, y0: number, east: boolean) {
    const x0 = Math.min(back, lip), x1 = Math.max(back, lip)
    const slab = rect(x0, y0, x1, y1)
    shell(marble, slab, slab, 24.2, 24.9); fill(marble, slab, 24.2, false)
    parapet(marble, roof, slab, 25, 0.5, 0.35, 0.1)
    if (D) { const x = lip + (east ? 2.4 : -2.4); box(marble, x - 0.2, y0 + 0.5, x + 0.2, y1 - 0.5, 24.6, 25.05) }
    // The side wall on 54th Street.
    box(alum, x0, y1 - 0.9, x1, y1, 0, 24.2)
    // The glass, five storeys behind the porch.
    const f = east ? new Face([back - 0.02, y1 - 0.9], [back - 0.02, y0]) : new Face([back + 0.02, y0], [back + 0.02, y1 - 0.9])
    const L = f.length
    f.wall(alum, R(east ? 4 : 0, L, 0, 24.2))
    if (east) {
      // A grey return at the north, then four storeys of glass standing proud, a fifth set back over them.
      const bay = D ? 9 : 5, up = 4.45, foot = 4.2
      f.wall(dark, R(0, 4, 0, 24.2))
      curtain(f, win, marble, R(4, L - 0.1, 22, 24.1), bay, 1, D ? 0.14 : 0.3)
      f.block(marble, R(4, L - 0.3, foot - 0.2, 22), 0, 1.2, E)
      const g = new Face(f.at(4, 0, 1.2).slice(0, 2) as XY, f.at(L - 0.3, 0, 1.2).slice(0, 2) as XY)
      curtain(g, win, marble, R(0.1, g.length - 0.1, foot, 21.9), bay, 4, D ? 0.14 : 0.3)
      if (D) for (let k = 0; k < 4; k++) g.block(marble, R(0.1, g.length - 0.1, foot + up * k - 0.1, foot + up * k + 0.5), 0.05, 0.12, { ends: false, top: false, under: false })
      curtain(f, win, marble, R(4, L - 0.3, 0.2, foot - 0.3), D ? 6 : 3, 1, D ? 0.14 : 0.3)
    } else curtain(f, win, marble, R(0.2, L - 0.1, 0.2, 23.8), D ? 13 : 7, 6, D ? 0.15 : 0.32)
  }

  function goodwinStone() {
    const x0 = 3.9, x1 = 43.3, y0 = -44.5
    const f = new Face([x0, y0], [x1, y0]), L = f.length
    // The marble front: a band, five rows of translucent panels, two ribbon windows.
    f.wall(marble, R(0, L, 5, 21.8))
    curtain(f, milk, alum, R(0.9, L - 0.9, 7.4, 15.4), D ? 22 : 11, 5, D ? 0.12 : 0.18)
    for (const z of [16.4, 19.2]) curtain(f, win, dark, R(0.9, L - 0.9, z, z + 1.45), D ? 22 : 7, D ? 3 : 1, D ? 0.09 : 0.16)
    // The roof terrace behind the front, under its slab with round holes.
    const front = rect(x0, y0, x1, -38.9)
    shell(marble, [front[0], front[1], front[2], front[3]], front, 21.7, 21.8)
    rim(marble, front, inset(front, 0.35), 21.8)
    shell(marble, inset(front, 0.35), inset(front, 0.35), 20.9, 21.8, true)
    fill(roof, inset(front, 0.35), 20.9)
    // Its ends, closed where the Museum Tower and the east wing stand against them.
    for (const e of [faces(front)[1], faces(front)[3]]) { e.panel(marble, R(0, e.length, 5, 21.7)); e.panel(dark, R(e === faces(front)[1] ? 1.6 : 0, e.length, 0, 5)) }
    const slab = rect(x0, y0 + 0.1, x1, -38.8)
    shell(marble, slab, slab, 24.7, 25); fill(marble, slab, 24.7, false); fill(marble, slab, 25)
    const holes = D ? 10 : 6
    for (let i = 0; i < holes; i++) {
      const c: XY = [x0 + L * (i + 0.5) / holes, -42.2], n = D ? 16 : 10
      const ring = Array.from({ length: n }, (_, k): XY => [c[0] + 1.05 * Math.cos(2 * Math.PI * k / n), c[1] + 1.05 * Math.sin(2 * Math.PI * k / n)])
      fan(dark, ring, c, 25.06)
      if (D) { const u = ring.slice().reverse(); u.forEach((a, k) => { const b = u[(k + 1) % n], m: V3 = [0, 0, -1]; dark.tri([...c, 24.64], [...a, 24.64], [...b, 24.64], undefined, undefined, undefined, [m, m, m]) }) }
    }
    if (D) for (let i = 0; i <= 6; i++) box(alum, x0 + 0.4 + (L - 1) * i / 6, y0 + 0.5, x0 + 0.6 + (L - 1) * i / 6, y0 + 0.7, 21, 24.7)
    // The body behind, with its two plant rooms and the water tank.
    const body = rect(x0, -38.9, x1, -23)
    block(alum, body, 31.2, { z0: 0 })
    faces(body)[0].glass(win, R(0.6, L - 0.6, 21.4, 24.6), 0.05, 12)
    block(alum, rect(x0 + 0.2, -38.7, 14.6, -23.2), 33.5, { z0: 30, drop: 0.6 })
    box(alum, 16, -33, 33, -27, 30, 33, false, 0.1)
    if (D) { box(roof, 19, -32, 23, -29, 33, 34.6, false, 0.1); box(roof, 25.5, -32, 29.5, -29, 33, 34.4, false, 0.1); box(alum, 35.5, -36.5, 40.5, -34, 30, 32.4, false, 0.1); box(roof, 35.6, -30, 38, -27.6, 30, 33, false, 0.3) }
    // The garden side: two tiers of milky glass, a brick parapet over them.
    block(alum, rect(x0, -23, x1, -20.3), 25.6, { drop: 0.5 })
    curtain(new Face([x1, -20.3], [x0, -20.3]), milk, marble, R(0.2, L - 0.2, 15, 24.9), D ? 20 : 7, 3, D ? 0.1 : 0.22)
    box(alum, x0, -20.3, x1, -17.6, 0, 14.6)
    curtain(new Face([x1, -17.6], [x0, -17.6]), milk, marble, R(0.2, L - 0.2, 8.2, 14.4), D ? 20 : 7, 2, D ? 0.1 : 0.22)
    // The white garden canopy on its slim posts, the glazed hall under it.
    const can = rect(x0, -17.6, 42.5, -9.3)
    shell(marble, can, can, 7.5, 8); fill(marble, can, 7.5, false); fill(marble, can, 8)
    flat(win, [x0, -17.5, 9], [42.5, -17.5, 9], [42.5, -16, 8.06], [x0, -16, 8.06], [0, 0.54, 0.84])
    if (D) { paneNumbers(win); for (let i = 1; i < 20; i++) { const x = x0 + 38.6 * i / 20; rod(marble, [x, -17.5, 9], [x, -16, 8.06], [0, 0.54, 0.84], 0.12, 0.08) } }
    curtain(new Face([42.5, -14.6], [x0, -14.6]), win, D ? alum : marble, R(0, 38.6, 0.2, 7.4), D ? 19 : 8, D ? 2 : 1, D ? 0.13 : 0.26, 0)
    fill(roof, rect(x0, -17.6, 42.5, -14.6), 7.4)
    for (let i = 0; i < (D ? 7 : 5); i++) { const x = 5.6 + 34.6 * i / (D ? 6 : 4), r = D ? 0.13 : 0.25; box(marble, x - r, -10.4 - r, x + r, -10.4 + r, 0, 7.5) }

    // Street level, set back under the marble: a glazed hall, the doors, a dark curved recess, a column.
    const g = new Face([x0, y0 + 1.6], [x1, y0 + 1.6])
    fill(marble, rect(x0, y0, x1, -38.9), 5, false)
    g.wall(dark, R(0, L, 0, 5))
    curtain(g, milk, D ? alum : dark, R(5, 21.4, 0.3, 4.7), D ? 8 : 4, 1, 0.14)
    g.block(win, R(21.8, 27, 0, 3.4), 0, 0.06, E); if (D) paneNumbers(win)
    if (D) for (let i = 0; i <= 4; i++) g.block(alum, R(21.8 + 1.3 * i - 0.08, 21.8 + 1.3 * i + 0.08, 0, 3.4), 0.05, 0.2, E)
    g.block(alum, R(0, 4.4, 0, 5), 0, 0.9, E)
    g.block(alum, R(L - 2.2, L, 0, 5), 0, 1.5, E)
    box(dark, 32.4, y0 + 0.1, 33.5, y0 + 1.6, 0, 5)
    // The curved entrance canopy, a grand piano in plan, edged in steel.
    const n = D ? 20 : 11, edge: XY[] = [[42.8, y0 + 0.4], [20.6, y0 + 0.4]]
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = Math.PI * t
      edge.push([20.6 + 22.2 * (1 - Math.cos(a)) / 2, y0 - 4.6 * Math.pow(Math.sin(a), 0.62) * (1 - 0.42 * t)])
    }
    const lipRing = edge
    shell(alum, lipRing, lipRing, 4.9, 5.35); fill(marble, lipRing, 5.35); fill(marble, lipRing, 4.9, false)
  }

  function johnson() {
    const x0 = 43.4, x1 = 57.6, y0 = -44.2
    const ring = rect(x0, y0, x1, -36)
    block(dark, ring, 26, { cope: dark, drop: 0.7 })
    block(alum, rect(x0, -36, x1, -19.6), 31, { cope: alum, drop: 0.7 })
    if (D) { box(roof, 46, -33, 50, -29, 30, 32.6, false, 0.1); box(roof, 52, -31, 55, -25, 30, 32, false, 0.1) }
    // Black steel: six storeys in a narrow, wide, wide, narrow rhythm, the windows round-cornered.
    const f = new Face([x0, y0], [x1, y0]), pier = 0.5, unit = (f.length - 5 * pier) / 8.6
    const widths = [1.8, 2.5, 2.5, 1.8].map((v) => v * unit), floors = 6, z0 = 0.4, up = 25 / floors
    let s = pier
    const sill = 0.35, head = 0.75
    for (const w of widths) {
      if (D) {
        for (let k = 0; k < floors; k++) window(f, R(s, s + w, z0 + k * up + sill, z0 + (k + 1) * up - head))
        f.block(dark, R(s - pier * 0.75, s - pier * 0.25, 0, 25.6), 0, 0.45, E)
      } else for (let k = 0; k < 3; k++) f.glass(win, R(s + 0.15, s + w - 0.15, z0 + 2 * k * up + 0.5, z0 + 2 * (k + 1) * up - 0.9), 0.05)
      s += w + pier
    }
    if (D) { f.block(dark, R(s - pier * 0.75, s - pier * 0.25, 0, 25.6), 0, 0.45, E); for (let k = 1; k <= floors; k++) f.block(dark, R(0, f.length, z0 + k * up - 0.45, z0 + k * up - 0.1), 0, 0.3, { ends: true, top: true, under: true }) }
    // The rear block on the garden, ribbed aluminium to the west and milky glass to the north.
    const rear = rect(x0 - 0.9, -19.6, x1, -9.2)
    block(alum, rear, 26, { drop: 0.7 })
    const [, , north, west] = faces(rear)
    if (D) for (let k = 1; k < 44; k++) west.panel(roof, R(0.1, 7, k * 0.58, k * 0.58 + 0.12), 0.03)
    for (let k = 0; k < 3; k++) west.glass(win, R(7.4, 9.8, 14.6 + k * 3.7, 17.2 + k * 3.7), 0.05)
    curtain(north, milk, marble, R(0.1, north.length - 0.1, 0.3, 25.3), D ? 10 : 5, D ? 9 : 5, D ? 0.1 : 0.22)
    // The link to the education building carries the same glass on.
    block(alum, rect(x1, -14, 67.6, -9.2), 25)
    curtain(new Face([67.4, -9.2], [x1, -9.2]), milk, marble, R(0, 9.8, 0.3, 24.1), D ? 6 : 3, D ? 9 : 5, D ? 0.1 : 0.22)
  }

  /** A round-cornered pane on a face. */
  function window(f: Face, r: Rect) {
    const q = 0.42, c = [[r.s1 - q, r.z1 - q, 0], [r.s0 + q, r.z1 - q, 90], [r.s0 + q, r.z0 + q, 180], [r.s1 - q, r.z0 + q, 270]]
    const pts = c.flatMap(([s, z, a]) => [0, 45, 90].map((b) => { const t = (a + b) * Math.PI / 180; return f.at(s + q * Math.cos(t), z + q * Math.sin(t), 0.05) }))
    const m = f.at((r.s0 + r.s1) / 2, (r.z0 + r.z1) / 2, 0.05)
    pts.forEach((a, i) => win.tri(m, a, pts[(i + 1) % pts.length], undefined, undefined, undefined, [f.n, f.n, f.n]))
    paneNumbers(win)
  }
}

const spec = (D: boolean) => {
  const p = build(D)
  for (const part of Object.values(p)) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] -= OX; part.pos[i + 2] += OY }
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: p.marble, material: finish('moma-marble', 0xf0eee8) },
    { part: p.dark, material: finish('moma-black-granite', 0x565a61) },
    { part: p.alum, material: finish('moma-aluminum', 0xb7bbbb) },
    { part: p.roof, material: PALETTE.roof },
    { part: p.win, material: PALETTE.window },
    { part: p.milk, material: windowVariant(2, 0xc6d4d9) },
  ]
  if (D) list.push(
    { part: p.black, material: windowVariant(3, 0x5a6674) },
    { part: p.sky, material: PALETTE.glass },
    { part: p.joint, material: finish('moma-granite-joint', 0x474b52) },
    { part: p.teal, material: finish('moma-roof-green', 0x86a89c) },
  )
  return list
}

const EXTRAS = { bearing: 29, osm: 'way/278346578', height: 78 }
if (import.meta.main) {
  const low = spec(false), n = low.reduce((s, { part }) => s + part.triangles, 0)
  const glb = writeGlb(NAME, low, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', ...EXTRAS })
  await Bun.write(new URL(`../models/${ID}.glb`, import.meta.url).pathname, glb)
  console.log(`${ID}.glb: ${n} triangles, ${(glb.length / 1024).toFixed(0)} KiB; ${low.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
  await writeCloser(ID, NAME, spec(true), EXTRAS)
}
